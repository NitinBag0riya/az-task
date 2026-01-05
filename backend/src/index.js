import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { config } from './database/config.js';
import { todoRoutes } from './routes/todoRoutes.js';
import { todoController } from './controllers/todoController.js';    

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors(config.cors));
app.use(helmet());


app.get('/', (req, res) => {
    res.send('API is running');
});

//db health check 
// app.get('/db/health', todoController.healthCheck);

app.use('/api/todos', todoRoutes);  

app.listen(config.port, () => {
    console.log(`Server is running on port ${config.port}`);
});

export default app;
