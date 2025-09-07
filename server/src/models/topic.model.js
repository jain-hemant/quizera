import mongoose from "mongoose";

const topicSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },
        description: {
            type: String,
            required: true,
            trim: true,
        },
        difficulty: {
            type: String,
            enum: ["beginner", "intermediate", "advanced"],
            required: true,
        },
        tags: {
            type: [String],
            default: [],
        },
    },
    { timestamps: true, versionKey: false }
);

const TopicModel = mongoose.model("topic", topicSchema);

export default TopicModel;