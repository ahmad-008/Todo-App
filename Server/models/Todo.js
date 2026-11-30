import { model, Schema } from "mongoose";

const todoSchema = new Schema({
    text: {
        type: String,
        required: true,
    },
    done: {
        type: Boolean,
        default: false
    },
},
    { timestamps: true }
);

export const Todo = model("Todo", todoSchema);