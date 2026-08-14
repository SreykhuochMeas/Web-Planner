const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Task = require('../models/task');

// Ensure upload directory exists automatically to prevent ENOENT errors
const uploadDir = 'public/uploads';
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage: storage });

router.get('/', (req, res) => {
  const tasks = Task.getAll();
  res.render('tasks/index', { tasks });
});

router.get('/edit/:id', (req, res) => {
  const editTask = Task.findById(req.params.id);
  if (!editTask) {
    return res.redirect('/');
  }
  res.render('tasks/edit', { editTask });
});

router.post('/add', upload.single('attachedFile'), (req, res) => {
  let fileName = null;
  if (req.body.fileOption === 'choosefile' && req.file) {
    fileName = req.file.filename;
  }

  const taskData = {
    ...req.body,
    attachedFile: fileName
  };
  
  Task.create(taskData);
  res.redirect('/');
});

router.post('/update/:id', upload.single('attachedFile'), (req, res) => {
  const existingTask = Task.findById(req.params.id);
  let fileName = existingTask ? existingTask.attachedFile : null;

  if (req.body.fileOption === 'nofile') {
    fileName = null;
  } else if (req.body.fileOption === 'choosefile' && req.file) {
    fileName = req.file.filename;
  }

  const taskData = {
    ...req.body,
    attachedFile: fileName
  };

  Task.update(req.params.id, taskData);
  res.redirect('/');
});

router.post('/delete/:id', (req, res) => {
  Task.delete(req.params.id);
  res.redirect('/');
});

module.exports = router;