import { DataSource, DataSourceOptions } from 'typeorm';
import * as path from 'path';

export function buildDataSourceOptions(env: NodeJS.ProcessEnv = process.env): DataSourceOptions {
  return {
    type: 'postgres',
    host: env.DB_HOST ?? 'localhost',
    port: Number(env.DB_PORT ?? 5432),
    username: env.DB_USERNAME ?? 'gameofclues',
    password: env.DB_PASSWORD ?? 'gameofclues_dev',
    database: env.DB_NAME ?? 'gameofclues',
    synchronize: env.DB_SYNCHRONIZE === 'true',
    logging: env.DB_LOGGING === 'true',
    entities: [path.join(__dirname, '..', '**', '*.entity{.ts,.js}')],
    migrations: [path.join(__dirname, 'migrations', '*{.ts,.js}')],
  };
}

export const AppDataSource = new DataSource(buildDataSourceOptions());
