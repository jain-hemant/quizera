import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: true,
    },
    options: {
        type: [String],
        required: true,
    },
    correct_answer: {
        type: String,
        required: true,
    },
    explanation: {
        type: String,
    },
});

const quizSchema = new mongoose.Schema(
    {
        topic_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "topic",
            required: true,
        },
        title: {
            type: String,
            required: true,
            trim: true,
        },
        difficulty: {
            type: String,
            enum: ["easy", "medium", "hard"],
            required: true,
        },
        questions: {
            type: [questionSchema],
            default: [],
        },
        created_by: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "user",
            required: true,
        },
    },
    { timestamps: { createdAt: 'created_at' }, versionKey: false }
);

const QuizModel = mongoose.model("quiz", quizSchema);

export default QuizModel;