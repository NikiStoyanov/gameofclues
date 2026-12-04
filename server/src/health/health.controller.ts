import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import type { HealthStatusResponse } from './health.types';
import { HealthService } from './health.service';

@ApiTags('health')
@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  @ApiOperation({ summary: 'Check API, PostgreSQL, and PostGIS availability' })
  @ApiOkResponse({ description: 'Current health status of backend services' })
  check(): Promise<HealthStatusResponse> {
    return this.healthService.check();
  }
}
