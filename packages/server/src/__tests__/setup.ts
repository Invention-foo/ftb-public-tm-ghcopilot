import { sequelize } from '../config/database';

// Set test environment
process.env.NODE_ENV = 'test';

beforeAll(async () => {
  try {
    await sequelize.authenticate();
    console.log('Test database connected');
    await sequelize.sync({ force: true });
  } catch (error) {
    console.error('Test database connection error:', error);
    throw error;
  }
});

afterAll(async () => {
  await sequelize.close();
});