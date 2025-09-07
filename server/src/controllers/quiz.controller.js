import QuizModel from "../models/quiz.model.js";

async function createQuiz(request, response, next) {
    try {
        const { title, topic_id, difficulty, questions, created_by } = request.body;
        if (!title || !topic_id || !difficulty || !created_by) {
            throw new Error("Title, topic, difficulty, and created_by are required!");
        }
        const newQuiz = await QuizModel.create({ title, topic_id, difficulty, questions, created_by });
        if (!newQuiz) {
            throw new Error("Error while creating quiz!");
        }
        return response.status(201).json({ message: "Quiz created successfully!", data: newQuiz });
    } catch (error) {
        return next(error);
    }
}

async function getQuizzes(request, response, next) {
    try {
        const quizzes = await QuizModel.find({}).populate("topic_id").populate("created_by");
        return response.status(200).json({ data: quizzes });
    } catch (error) {
        return next(error);
    }
}

async function getQuizById(request, response, next) {
    try {
        const { id } = request.params;
        const quiz = await QuizModel.findById(id).populate("topic_id").populate("created_by");
        if (!quiz) {
            throw new Error("Quiz not found!");
        }
        return response.status(200).json({ data: quiz });
    } catch (error) {
        return next(error);
    }
}

async function updateQuiz(request, response, next) {
    try {
        const { id } = request.params;
        const { title, topic_id, difficulty, questions, created_by } = request.body;
        const updatedQuiz = await QuizModel.findByIdAndUpdate(
            id,
            { title, topic_id, difficulty, questions, created_by },
            { new: true }
        );
        if (!updatedQuiz) {
            throw new Error("Quiz not found!");
        }
        return response.status(200).json({ message: "Quiz updated successfully!", data: updatedQuiz });
    } catch (error) {
        return next(error);
    }
}

async function deleteQuiz(request, response, next) {
    try {
        const { id } = request.params;
        const deletedQuiz = await QuizModel.findByIdAndDelete(id);
        if (!deletedQuiz) {
            throw new Error("Quiz not found!");
        }
        return response.status(200).json({ message: "Quiz deleted successfully!" });
    } catch (error) {
        return next(error);
    }
}

export default { createQuiz, getQuizzes, getQuizById, updateQuiz, deleteQuiz };