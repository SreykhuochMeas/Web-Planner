let tasks = [
  {
    id: 1,
    title: "Finish Version 1 Code",
    priority: "High",
    endDate: "2026-08-30",
    description: "Verify full CRUD and details features work correctly.",
    hashtag: "#v1 #coding",
    comment: "Keep code clean and structured.",
    attachedFile: "notes.txt"
  }
];

class Task {
  static getAll() {
    return tasks;
  }

  static findById(id) {
    return tasks.find(task => task.id == id);
  }

  static create(data) {
    const newTask = {
      id: Date.now(),
      title: data.title,
      priority: data.priority,
      endDate: data.endDate,
      description: data.description,
      hashtag: data.hashtag,
      comment: data.comment,
      attachedFile: data.attachedFile
    };
    tasks.push(newTask);
  }

  static update(id, data) {
    const index = tasks.findIndex(task => task.id == id);
    if (index !== -1) {
      tasks[index] = {
        id: Number(id),
        title: data.title,
        priority: data.priority,
        endDate: data.endDate,
        description: data.description,
        hashtag: data.hashtag,
        comment: data.comment,
        attachedFile: data.attachedFile
      };
    }
  }

  static delete(id) {
    tasks = tasks.filter(task => task.id != id);
  }
}

module.exports = Task;