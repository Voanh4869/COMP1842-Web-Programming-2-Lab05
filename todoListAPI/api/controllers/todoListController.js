const mongoose = require('mongoose');
Task = mongoose.model('Task');

// List all tasks
exports.list_all_tasks = function(req, res) {
    Task.find({}, function(err, task) {
        if (err)
            res.send(err);
        res.json(task);
    });
}

// Create a new task
exports.create_a_task = function(req, res) {
    const new_task = new Task(req.body);
    new_task.save(function(err, task) {
        if (err)
            res.send(err);
        res.json(task);
    });
}

// Read a specific task by ID
exports.read_a_task = function(req, res) {
    Task.findById(req.params.taskId, function(err, task) {
        if (err)
            res.send(err);
        res.json(task);
    });
}

// Update a specific task by ID
exports.update_a_task = function(req, res) {
    Task.findOneAndUpdate({_id: req.params.taskId}, req.body, {new: true}, function(err, task) {
        if (err)
            res.send(err);
        res.json(task);
    });
}

// Delete a specific task by ID
exports.delete_a_task = function(req, res) {
    Task.remove({_id: req.params.taskId}, 
        function(err, task) {
        if (err)
            res.send(err);
        res.json({ message: 'Task successfully deleted' });
    });
}