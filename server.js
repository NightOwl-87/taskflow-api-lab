require('dotenv').config();

const cors = require('cors');
const express = require('express');
const app = express();

app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173'
}));

// Fix Bug 1: Parse incoming JSON
app.use(express.json());

app.post('/api/tasks', (req, res) => {
    const newTask = {
        id: 1,
        title: req.body.title,
        done: false
    };

    res.status(201).json(newTask);
});

app.get('/api/tasks/:id', (req, res, next) => {
    try {
        // Fix Bug 2: Use route parameters
        const taskId = req.params.id;

        if (taskId === '1') {
            res.status(200).json({
                id: 1,
                title: "Write tests",
                done: false
            });
        } else {
            throw new Error("Task not found");
        }

    } catch (err) {
        // Fix Bug 3: Forward errors
        next(err);
    }
});

// Fix: Global error handler
app.use((err, req, res, next) => {
    res.status(500).json({
        error: err.message
    });
});

module.exports = app;