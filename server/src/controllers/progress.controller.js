import ProgressModel from "../models/progress.model.js";

async function createProgress(request, response, next) {
    try {
        const { user_id, topic_id, mastery_score, attempts } = request.body;
        if (!user_id || !topic_id) {
            throw new Error("User ID and topic ID are required!");
        }
        const newProgress = await ProgressModel.create({ user_id, topic_id, mastery_score, attempts });
        if (!newProgress) {
            throw new Error("Error while creating progress!");
        }
        return response.status(201).json({ message: "Progress created successfully!", data: newProgress });
    } catch (error) {
        return next(error);
    }
}

async function getProgresses(request, response, next) {
    try {
        const progresses = await ProgressModel.find({}).populate("user_id").populate("topic_id");
        return response.status(200).json({ data: progresses });
    } catch (error) {
        return next(error);
    }
}

async function getProgressById(request, response, next) {
    try {
        const { id } = request.params;
        const progress = await ProgressModel.findById(id).populate("user_id").populate("topic_id");
        if (!progress) {
            throw new Error("Progress not found!");
        }
        return response.status(200).json({ data: progress });
    } catch (error) {
        return next(error);
    }
}

async function updateProgress(request, response, next) {
    try {
        const { id } = request.params;
        const { user_id, topic_id, mastery_score, attempts } = request.body;
        const updatedProgress = await ProgressModel.findByIdAndUpdate(
            id,
            { user_id, topic_id, mastery_score, attempts },
            { new: true }
        );
        if (!updatedProgress) {
            throw new Error("Progress not found!");
        }
        return response.status(200).json({ message: "Progress updated successfully!", data: updatedProgress });
    } catch (error) {
        return next(error);
    }
}

async function deleteProgress(request, response, next) {
    try {
        const { id } = request.params;
        const deletedProgress = await ProgressModel.findByIdAndDelete(id);
        if (!deletedProgress) {
            throw new Error("Progress not found!");
        }
        return response.status(200).json({ message: "Progress deleted successfully!" });
    } catch (error) {
        return next(error);
    }
}

export default { createProgress, getProgresses, getProgressById, updateProgress, deleteProgress };