import mongoose from "mongoose";

const progressSchema = new mongoose.Schema(
    {
        user_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "user",
            required: true,
        },
        topic_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "topic",
            required: true,
        },
        mastery_score: {
            type: Number,
            default: 0,
        },
        attempts: {
            type: Number,
            default: 0,
        },
    },
    { timestamps: { updatedAt: 'last_updated' }, versionKey: false }
);

const ProgressModel = mongoose.model("progress", progressSchema);

export default ProgressModel;