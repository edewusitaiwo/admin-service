import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import morgan from 'morgan';
import compression from 'compression';
import swaggerUi from 'swagger-ui-express';

import adminRouter from './routes.js';
import globalErrorHandler from './errorController.js';
import swaggerSpec from './config/swagger.js';

const app = express();

app.use(express.json());

app.use('/api/v1/admins', adminRouter);

app.use(express.json());
app.use(helmet());
app.use(morgan('dev'));
app.use(compression());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use(globalErrorHandler);

app.get('/', (req, res) => {
  res.json({
    message: 'Admin Service is running',
  });
});

export default app;
