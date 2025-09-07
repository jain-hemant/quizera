import mongoose from "mongoose";

const answerSchema = new mongoose.Schema({
    question_id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
    },
    selected_option: {
        type: String,
        required: true,
    },
    correct: {
        type: Boolean,
        required: true,
    },
});

const attemptSchema = new mongoose.Schema(
    {
        quiz_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "quiz",
            required: true,
        },
        user_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "user",
            required: true,
        },
        score: {
            type: Number,
            required: true,
        },
        time_taken: {
            type: Number,
            required: true,
        },
        answers: {
            type: [answerSchema],
            default: [],
        },
    },
    { timestamps: { createdAt: 'attempted_at' }, versionKey: false }
);

const AttemptModel = mongoose.model("attempt", attemptSchema);

export default AttemptModel;