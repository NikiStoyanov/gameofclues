import { Injectable, Optional } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import type { HealthStatusResponse } from './health.types';

@Injectable()
export class HealthService {
  constructor(
    @Optional()
    @InjectDataSource()
    private readonly dataSource?: DataSource,
  ) {}

  async check(): Promise<HealthStatusResponse> {
    const timestamp = new Date().toISOString();

    if (!this.dataSource || !this.dataSource.isInitialized) {
      return {
        status: 'degraded',
        timestamp,
        services: {
          database: 'down',
          postgis: 'unknown',
        },
      };
    }

    try {
      await this.dataSource.query('SELECT 1');
    } catch {
      return {
        status: 'degraded',
        timestamp,
        services: {
          database: 'down',
          postgis: 'unknown',
        },
      };
    }

    let postgisStatus: 'up' | 'down' = 'down';
    try {
      await this.dataSource.query('SELECT PostGIS_Version()');
      postgisStatus = 'up';
    } catch {
      postgisStatus = 'down';
    }

    return {
      status: postgisStatus === 'up' ? 'ok' : 'degraded',
      timestamp,
      services: {
        database: 'up',
        postgis: postgisStatus,
      },
    };
  }
}
