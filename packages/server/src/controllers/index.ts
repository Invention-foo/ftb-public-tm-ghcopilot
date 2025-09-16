class IndexController {
    public async getIndex(req, res) {
        res.send('Hello from the Index Controller!');
    }

    public async postIndex(req, res) {
        const data = req.body;
        res.json({ message: 'Data received', data });
    }
}

export default IndexController;
export {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask
} from './task.controller';