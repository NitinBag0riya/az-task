import { CosmosClient } from '@azure/cosmos';
import { config } from './config.js';

// config validation
if (!config.cosmos.endpoint || !config.cosmos.key) {
    throw new Error('COSMOS_ENDPOINT and COSMOS_KEY must be set');
}

const client = new CosmosClient({
  endpoint: config.cosmos.endpoint,
  key: config.cosmos.key,
});

const database = client.database(config.cosmos.database);
const container = database.container(config.cosmos.container);

export const cosmosDb = {
  client,
  database,
  container,

  async healthCheck() {
    try {
      await database.read();
      return { status: 'healthy', database: config.cosmos.database };
    } catch (error) {
      return { status: 'unhealthy', error: error.message };
    }
  },
};
