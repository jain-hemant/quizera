from langchain_openai import ChatOpenAI
from langchain.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from ai.config.database import get_database
from ai.models.schemas import Progress, Quiz, Topic, User
from typing import List, Dict, Any
import os
from langgraph.graph import StateGraph, END

class RecommendationService:
    def __init__(self):
        self.llm = ChatOpenAI(model="gpt-3.5-turbo", api_key=os.getenv("OPENAI_API_KEY"))
        self.db = get_database()

        # Define the LangGraph state
        class GraphState(dict):
            user_id: str
            progress_data: List[Progress]
            available_quizzes: List[Dict]
            available_topics: List[Dict]
            analysis_results: str = ""
            recommendations: List[Dict] = []

        self.workflow = StateGraph(GraphState)

        # Define nodes
        self.workflow.add_node("fetch_data", self._fetch_data)
        self.workflow.add_node("analyze_progress", self._analyze_progress)
        self.workflow.add_node("generate_recommendations", self._generate_recommendations)
        self.workflow.add_node("validate_recommendations", self._validate_recommendations)

        # Define edges
        self.workflow.set_entry_point("fetch_data")
        self.workflow.add_edge("fetch_data", "analyze_progress")
        self.workflow.add_edge("analyze_progress", "generate_recommendations")
        self.workflow.add_edge("generate_recommendations", "validate_recommendations")
        self.workflow.add_edge("validate_recommendations", END)

        self.app = self.workflow.compile()

    async def _fetch_data(self, state: GraphState):
        user_id = state["user_id"]
        progress_data = state["progress_data"]

        quizzes_cursor = self.db["quizzes"].find({})
        quizzes = await quizzes_cursor.to_list(length=100)  # Limit for example

        topics_cursor = self.db["topics"].find({})
        topics = await topics_cursor.to_list(length=100)  # Limit for example

        return {
            "available_quizzes": quizzes,
            "available_topics": topics,
        }

    async def _analyze_progress(self, state: GraphState):
        user_progress_str = "\n".join([
            f"Topic: {p.topic_id}, Mastery: {p.mastery_score}, Attempts: {p.attempts}"
            for p in state["progress_data"]
        ])

        analysis_prompt = ChatPromptTemplate.from_messages([
            ("system", "You are an AI assistant that analyzes student progress."),
            ("user", "Analyze the following user progress data and identify areas of strength and weakness. Provide a concise summary.\n\n" +
                     "User Progress:\n{user_progress}")
        ])

        chain = analysis_prompt | self.llm | StrOutputParser()
        analysis_results = await chain.invoke({"user_progress": user_progress_str})

        return {"analysis_results": analysis_results}

    async def _generate_recommendations(self, state: GraphState):
        available_quizzes_str = "\n".join([
            f"Quiz ID: {q['_id']}, Title: {q['title']}, Difficulty: {q['difficulty']}, Topic: {q['topic_id']}"
            for q in state["available_quizzes"]
        ])

        recommendation_prompt = ChatPromptTemplate.from_messages([
            ("system", "You are a helpful AI assistant that recommends quizzes to students based on their progress analysis."),
            ("user", "Given the following user progress analysis and available quizzes, recommend 3 quizzes that would be most beneficial for the student.\n\n" +
                     "User Progress Analysis:\n{analysis_results}\n\n" +
                     "Available Quizzes:\n{available_quizzes}\n\n" +
                     "Provide your recommendations as a comma-separated list of Quiz IDs, followed by a brief reason for each recommendation. Example: quiz_id_1:reason_1, quiz_id_2:reason_2"),
        ])

        chain = recommendation_prompt | self.llm | StrOutputParser()

        response = await chain.invoke({
            "analysis_results": state["analysis_results"],
            "available_quizzes": available_quizzes_str
        })

        recommendations = []
        for item in response.split(", "):
            if ":" in item:
                quiz_id, reason = item.split(":", 1)
                recommendations.append({"quiz_id": quiz_id.strip(), "reason": reason.strip()})
        
        return {"recommendations": recommendations}

    async def _validate_recommendations(self, state: GraphState):
        valid_recommendations = []
        available_quiz_ids = {str(q['_id']) for q in state["available_quizzes"]}

        for rec in state["recommendations"]:
            if rec["quiz_id"] in available_quiz_ids:
                # Optionally fetch full quiz details to return
                quiz_details = next((q for q in state["available_quizzes"] if str(q['_id']) == rec["quiz_id"]), None)
                if quiz_details:
                    valid_recommendations.append({
                        "quiz_id": rec["quiz_id"],
                        "title": quiz_details["title"],
                        "reason": rec["reason"]
                    })
        return {"recommendations": valid_recommendations}

    async def get_quiz_recommendations_workflow(self, user_id: str, progress_data: List[Progress]):
        initial_state = {
            "user_id": user_id,
            "progress_data": progress_data,
            "available_quizzes": [],
            "available_topics": [],
            "analysis_results": "",
            "recommendations": []
        }
        final_state = await self.app.invoke(initial_state)
        return final_state["recommendations"]
