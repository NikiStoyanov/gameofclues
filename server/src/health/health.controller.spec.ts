import { Test } from '@nestjs/testing';
import { DataSource } from 'typeorm';
import { HealthController } from './health.controller';
import { HealthService } from './health.service';

describe('HealthController', () => {
  it('returns ok when database and PostGIS respond', async () => {
    const queries: string[] = [];
    const mockDataSource = {
      isInitialized: true,
      query: async (sql: string) => {
        queries.push(sql);
        return [{ ok: 1 }];
      },
    } as unknown as DataSource;

    const moduleRef = await Test.createTestingModule({
      controllers: [HealthController],
      providers: [HealthService, { provide: DataSource, useValue: mockDataSource }],
    }).compile();

    const controller = moduleRef.get(HealthController);
    const result = await controller.check();

    expect(result.status).toBe('ok');
    expect(result.services.database).toBe('up');
    expect(result.services.postgis).toBe('up');
    expect(queries).toEqual(['SELECT 1', 'SELECT PostGIS_Version()']);
  });

  it('returns degraded when database is up but PostGIS query fails', async () => {
    const mockDataSource = {
      isInitialized: true,
      query: async (sql: string) => {
        if (sql.includes('PostGIS_Version')) {
          throw new Error('extension postgis not installed');
        }
        return [{ ok: 1 }];
      },
    } as unknown as DataSource;

    const moduleRef = await Test.createTestingModule({
      controllers: [HealthController],
      providers: [HealthService, { provide: DataSource, useValue: mockDataSource }],
    }).compile();

    const controller = moduleRef.get(HealthController);
    const result = await controller.check();

    expect(result.status).toBe('degraded');
    expect(result.services.database).toBe('up');
    expect(result.services.postgis).toBe('down');
  });

  it('returns degraded when DataSource is not initialized', async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [HealthController],
      providers: [HealthService],
    }).compile();

    const controller = moduleRef.get(HealthController);
    const result = await controller.check();

    expect(result.status).toBe('degraded');
    expect(result.services.database).toBe('down');
    expect(result.services.postgis).toBe('unknown');
  });
});
