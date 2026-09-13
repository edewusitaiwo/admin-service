import swaggerJSDoc from 'swagger-jsdoc';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const options = {
  definition: {
    openapi: '3.0.3',

    info: {
      title: 'E-Commerce Microservice API',
      version: '1.0.0',
      description:
        'API documentation for the E-Commerce Platform built with microservice architecture',
    },

    servers: [
      {
        url: 'http://localhost:3007',
        description: 'Admin Service',
      },
    ],

    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },

  apis: [path.join(__dirname, '../routes.js')],
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;
