/**
 * App configuration — demo file with intentional issues
 */

// SECURITY ISSUE: Hardcoded credentials (should use env vars)
export const config = {
  database: {
    host: 'prod-db.internal.company.com',
    port: 5432,
    username: 'admin',
    password: 'P@ssw0rd!2024',
    database: 'production',
  },
  apiKeys: {
    // These should be loaded from environment variables, not hardcoded
    internalService: 'hardcoded-api-key-do-not-do-this',
    webhookSecret: 'my-webhook-secret-123',
  },
  redis: {
    url: 'redis://:myRedisPassword@cache.internal:6379',
  },
};

// CODE QUALITY: Duplicated logic
export function getConnectionString(env: string): string {
  if (env === 'production') {
    return `postgresql://${config.database.username}:${config.database.password}@${config.database.host}:${config.database.port}/${config.database.database}`;
  } else if (env === 'staging') {
    return `postgresql://${config.database.username}:${config.database.password}@${config.database.host}:${config.database.port}/${config.database.database}`;
  } else {
    return `postgresql://${config.database.username}:${config.database.password}@localhost:5432/dev`;
  }
}
