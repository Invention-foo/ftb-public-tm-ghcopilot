import { Sequelize } from 'sequelize';
import config from '../../config/config.json';
import { Config } from '../types/config';

const env = process.env.NODE_ENV || 'development';
const dbConfig = (config as Config)[env as keyof Config];

export const sequelize = new Sequelize(
  dbConfig.database,
  dbConfig.username,
  dbConfig.password,
  {
    host: dbConfig.host,
    dialect: dbConfig.dialect,
    logging: false
  }
);

export default sequelize;