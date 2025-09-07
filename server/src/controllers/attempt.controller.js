import AttemptModel from "../models/attempt.model.js";

async function createAttempt(request, response, next) {
    try {
        const { quiz_id, user_id, score, time_taken, answers } = request.body;
        if (!quiz_id || !user_id || score === undefined || !time_taken) {
            throw new Error("Quiz ID, user ID, score, and time taken are required!");
        }
        const newAttempt = await AttemptModel.create({ quiz_id, user_id, score, time_taken, answers });
        if (!newAttempt) {
            throw new Error("Error while creating attempt!");
        }
        return response.status(201).json({ message: "Attempt created successfully!", data: newAttempt });
    } catch (error) {
        return next(error);
    }
}

async function getAttempts(request, response, next) {
    try {
        const attempts = await AttemptModel.find({}).populate("quiz_id").populate("user_id");
        return response.status(200).json({ data: attempts });
    } catch (error) {
        return next(error);
    }
}

async function getAttemptById(request, response, next) {
    try {
        const { id } = request.params;
        const attempt = await AttemptModel.findById(id).populate("quiz_id").populate("user_id");
        if (!attempt) {
            throw new Error("Attempt not found!");
        }
        return response.status(200).json({ data: attempt });
    } catch (error) {
        return next(error);
    }
}

async function updateAttempt(request, response, next) {
    try {
        const { id } = request.params;
        const { quiz_id, user_id, score, time_taken, answers } = request.body;
        const updatedAttempt = await AttemptModel.findByIdAndUpdate(
            id,
            { quiz_id, user_id, score, time_taken, answers },
            { new: true }
        );
        if (!updatedAttempt) {
            throw new Error("Attempt not found!");
        }
        return response.status(200).json({ message: "Attempt updated successfully!", data: updatedAttempt });
    } catch (error) {
        return next(error);
    }
}

async function deleteAttempt(request, response, next) {
    try {
        const { id } = request.params;
        const deletedAttempt = await AttemptModel.findByIdAndDelete(id);
        if (!deletedAttempt) {
            throw new Error("Attempt not found!");
        }
        return response.status(200).json({ message: "Attempt deleted successfully!" });
    } catch (error) {
        return next(error);
    }
}

export default { createAttempt, getAttempts, getAttemptById, updateAttempt, deleteAttempt };