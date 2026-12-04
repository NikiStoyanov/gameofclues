export interface HealthStatusResponse {
  status: 'ok' | 'degraded';
  timestamp: string;
  services: {
    database: 'up' | 'down' | 'unknown';
    postgis: 'up' | 'down' | 'unknown';
  };
}
