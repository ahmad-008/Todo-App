import { Todo } from "../models/Todo.js";
import { isValidObjectId } from "mongoose";

export const getTodos = async (req, res) => {
    try {
        const todos = await Todo.find();
        res.status(200).json(todos);
        console.log("Todos fetched successfully!")
    } catch (error) {
        res.status(500).json({ message: "Something went wrong!" });
        console.log(error);
    }
}


export const createTodo = async (req, res) => {
    try {
        const { text } = req.body;
        if (!text) {
            return res.status(400).json({ message: "Please provide a text!" });
        }
        const newTodo = await Todo.create({ text });
        res.status(201).json(newTodo);
        console.log("Todo created successfully!");
    } catch (error) {
        res.status(500).json({ message: "Something went wrong!" });
        console.log(error);
    }
}


export const deleteTodo = async (req, res) => {
    try {
        const id = req.params.id;
        if (!isValidObjectId(id)){
            return res.status(404).json({ message: "Enter a valid Id!" });
        }
        const todoById = await Todo.findByIdAndDelete(id);
        if (!todoById) {
            return res.status(404).json({ message: "Requested id not found!" });
        }
        res.status(200).json(todoById);
        console.log("Deleted Successfully!");
    } catch (error) {
        res.status(500).json({ message: "Something went wrong!" });
        console.log(error);
    }
}


export const toggleTodo = async (req, res) => {
    try {
        const id = req.params.id;
         if (!isValidObjectId(id)) {
            return res.status(404).json({ message: "Enter a valid Id!" });
        }
        const toChange = await Todo.findById(id);
       if (!toChange) {
            return res.status(404).json({ message: "Id not found!" });
        }
        toChange.done = !toChange.done;
        await toChange.save();

        res.status(200).json(toChange);
        console.log("Changed Successfully!");
    } catch (error) {
        res.status(500).json({ message: "Something went wrong!" });
        console.log(error);
    }
}


