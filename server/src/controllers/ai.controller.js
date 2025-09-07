import axios from "axios";

async function getRecommendations(request, response, next) {
    try {
        const { user_id, progress_data } = request.body;
        const aiServiceUrl = process.env.AI_SERVICE_URL || "http://localhost:8000/api/recommendations";

        const aiResponse = await axios.post(aiServiceUrl, {
            user_id,
            progress_data,
        });

        return response.status(200).json(aiResponse.data);
    } catch (error) {
        console.error("Error calling AI service:", error.message);
        return next(error);
    }
}

export default { getRecommendations };