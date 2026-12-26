
import express from 'express';
import Task from './taskModel';
import asyncHandler from 'express-async-handler';

const router = express.Router(); 

// Get tasks 
router.get('/', asyncHandler(async (req, res) => {
    console.log('LOGGED IN USER ID:', req.user._id);

    const tasks = await Task.find({
        userId: req.user._id
    });

    console.log('TASKS FOUND:', tasks.length);

    res.status(200).json(tasks);
}));

// POST
router.post('/', asyncHandler(async (req, res) => {
    const newTask = {
        ...req.body,
        userId: req.user._id
    };

    const task = await Task(newTask).save();

    res.status(201).json(task);
}));

// PUT 
router.put('/:id', asyncHandler(async (req, res) => {
    const updates = { ...req.body };

    delete updates._id;
    delete updates.userId;

    const result = await Task.updateOne(
        {
            _id: req.params.id,
            userId: req.user._id
        },
        {
            $set: updates
        }
    );

    if (result.matchedCount) {
        res.status(200).json({
            code: 200,
            msg: 'Task Updated Successfully'
        });
    } else {
        res.status(404).json({
            code: 404,
            msg: 'Unable to find Task'
        });
    }
}));

// DELETE
router.delete('/:id', asyncHandler(async (req, res) => {
    const result = await Task.deleteOne({
        _id: req.params.id,
        userId: req.user._id
    });

    if (result.deletedCount) {
        res.status(204).end();
    } else {
        res.status(404).json({
            code: 404,
            msg: 'Unable to find Task'
        });
    }
}));

export default router;
