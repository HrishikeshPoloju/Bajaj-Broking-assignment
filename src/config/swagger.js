const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const path = require('path');

const setupSwagger = (app) => {
    try {
        const swaggerDocument = YAML.load(path.join(__dirname, '../../swagger.yaml'));

        app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
        console.log('Swagger UI initialized at /api-docs');
    } catch (error) {
        console.error('Failed to load Swagger definition:', error.message);
    }
};

module.exports = setupSwagger;
