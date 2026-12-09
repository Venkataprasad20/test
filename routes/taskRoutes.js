import express from "express";
import mongoose from "mongoose";
import Task from "../models/Task.js";

const router = express.Router();

const allowedStatuses = [
    "Pending",
    "In Progress",
    "Completed"
];

const allowedPriorities = [
    "Low",
    "Medium",
    "High"
];

function validateTaskId(req, res, next) {

    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
            message: "Invalid task ID"
        });
    }

    next();
}

// GET all tasks
router.get("/", async (req, res, next) => {

    try {

        const { status } = req.query;

        const filter = {};

        if (status !== undefined) {

            if (
                typeof status !== "string" ||
                !allowedStatuses.includes(status)
            ) {
                return res.status(400).json({
                    message: "Invalid status"
                });
            }

            filter.status = status;
        }

        const tasks = await Task.find(filter);

        res.status(200).json(tasks);

    } catch (error) {
        next(error);
    }

});

// GET task by ID
router.get("/:id", validateTaskId, async (req, res, next) => {

    try {

        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json(task);

    } catch (error) {
        next(error);
    }

});

// CREATE task
router.post("/", async (req, res, next) => {

    try {

        const {
            title,
            description,
            status,
            priority
        } = req.body;

        if (typeof title !== "string") {
            return res.status(400).json({
                message: "Title must be a string"
            });
        }

        if (
            description !== undefined &&
            typeof description !== "string"
        ) {
            return res.status(400).json({
                message: "Description must be a string"
            });
        }

        if (
            status !== undefined &&
            (
                typeof status !== "string" ||
                !allowedStatuses.includes(status)
            )
        ) {
            return res.status(400).json({
                message: "Invalid status"
            });
        }

        if (
            priority !== undefined &&
            (
                typeof priority !== "string" ||
                !allowedPriorities.includes(priority)
            )
        ) {
            return res.status(400).json({
                message: "Invalid priority"
            });
        }

        const task = await Task.create({
            title,
            description,
            status,
            priority
        });

        res.status(201).json(task);

    } catch (error) {
        next(error);
    }

});

// UPDATE task
router.put("/:id", validateTaskId, async (req, res, next) => {

    try {

        const {
            title,
            description,
            status,
            priority
        } = req.body;

        const updates = {};

        if (title !== undefined) {

            if (typeof title !== "string") {
                return res.status(400).json({
                    message: "Title must be a string"
                });
            }

            updates.title = title;
        }

        if (description !== undefined) {

            if (typeof description !== "string") {
                return res.status(400).json({
                    message: "Description must be a string"
                });
            }

            updates.description = description;
        }

        if (status !== undefined) {

            if (
                typeof status !== "string" ||
                !allowedStatuses.includes(status)
            ) {
                return res.status(400).json({
                    message: "Invalid status"
                });
            }

            updates.status = status;
        }

        if (priority !== undefined) {

            if (
                typeof priority !== "string" ||
                !allowedPriorities.includes(priority)
            ) {
                return res.status(400).json({
                    message: "Invalid priority"
                });
            }

            updates.priority = priority;
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "No valid fields provided"
            });
        }

        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedTask) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json(updatedTask);

    } catch (error) {
        next(error);
    }

});

// DELETE task
router.delete("/:id", validateTaskId, async (req, res, next) => {

    try {

        const deletedTask = await Task.findByIdAndDelete(
            req.params.id
        );

        if (!deletedTask) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        next(error);
    }

});

export default router;