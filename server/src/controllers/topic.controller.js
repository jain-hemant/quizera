import TopicModel from "../models/topic.model.js";

async function createTopic(request, response, next) {
    try {
        const { title, description, difficulty, tags } = request.body;
        if (!title || !description || !difficulty) {
            throw new Error("Title, description, and difficulty are required!");
        }
        const newTopic = await TopicModel.create({ title, description, difficulty, tags });
        if (!newTopic) {
            throw new Error("Error while creating topic!");
        }
        return response.status(201).json({ message: "Topic created successfully!", data: newTopic });
    } catch (error) {
        return next(error);
    }
}

async function getTopics(request, response, next) {
    try {
        const topics = await TopicModel.find({});
        return response.status(200).json({ data: topics });
    } catch (error) {
        return next(error);
    }
}

async function getTopicById(request, response, next) {
    try {
        const { id } = request.params;
        const topic = await TopicModel.findById(id);
        if (!topic) {
            throw new Error("Topic not found!");
        }
        return response.status(200).json({ data: topic });
    } catch (error) {
        return next(error);
    }
}

async function updateTopic(request, response, next) {
    try {
        const { id } = request.params;
        const { title, description, difficulty, tags } = request.body;
        const updatedTopic = await TopicModel.findByIdAndUpdate(
            id,
            { title, description, difficulty, tags },
            { new: true }
        );
        if (!updatedTopic) {
            throw new Error("Topic not found!");
        }
        return response.status(200).json({ message: "Topic updated successfully!", data: updatedTopic });
    } catch (error) {
        return next(error);
    }
}

async function deleteTopic(request, response, next) {
    try {
        const { id } = request.params;
        const deletedTopic = await TopicModel.findByIdAndDelete(id);
        if (!deletedTopic) {
            throw new Error("Topic not found!");
        }
        return response.status(200).json({ message: "Topic deleted successfully!" });
    } catch (error) {
        return next(error);
    }
}

export default { createTopic, getTopics, getTopicById, updateTopic, deleteTopic };