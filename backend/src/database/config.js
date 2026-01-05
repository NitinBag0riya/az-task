
export const config = Object.freeze({
    port: parseInt(process.env.PORT, 10) || 3001,
    nodeEnv: process.env.NODE_ENV || 'development',
    cosmos: {
      endpoint: process.env.COSMOS_ENDPOINT,
      key: process.env.COSMOS_KEY,
      database: process.env.COSMOS_DATABASE || 'taskdb',
      container: process.env.COSMOS_CONTAINER || 'tasks',
    },
    cors: {
      origins: process.env.ALLOWED_ORIGINS?.split(',') || [
        'http://localhost:5173',
      ],
    },
  });
