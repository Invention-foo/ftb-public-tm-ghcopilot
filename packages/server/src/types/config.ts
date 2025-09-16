export interface DbConfig {
  username: string;
  password: string;
  database: string;
  host: string;
  dialect: 'postgres';
  logging?: boolean;
}

export interface Config {
  development: DbConfig;
  test: DbConfig;
  production: DbConfig;
}