import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../config/database';

class Task extends Model {
  public id!: number;
  public title!: string;
  public description?: string;
  public status!: 'TODO' | 'IN_PROGRESS' | 'DONE';
  public dueDate?: Date;
}

Task.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: DataTypes.TEXT,
  status: {
    type: DataTypes.ENUM('TODO', 'IN_PROGRESS', 'DONE'),
    defaultValue: 'TODO',
  },
  dueDate: DataTypes.DATE
}, {
  sequelize,
  modelName: 'Task',
});

export default Task;