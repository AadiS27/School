const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { testConnection } = require('./config/database');
const schoolRoutes = require('./routes/schoolRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// Routes
app.use('/api', schoolRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Server is running',
        timestamp: new Date().toISOString()
    });
});

// Root endpoint with API documentation
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'School Management API',
        version: '1.0.0',
        endpoints: {
            'POST /api/addSchool': 'Add a new school',
            'GET /api/listSchools': 'List schools sorted by distance from user location',
            'GET /api/schools': 'Get all schools',
            'GET /api/schools/:id': 'Get school by ID',
            'GET /health': 'Health check'
        },
        documentation: {
            'addSchool': {
                method: 'POST',
                url: '/api/addSchool',
                body: {
                    name: 'string (required)',
                    address: 'string (required)',
                    latitude: 'number (required, -90 to 90)',
                    longitude: 'number (required, -180 to 180)'
                }
            },
            'listSchools': {
                method: 'GET',
                url: '/api/listSchools',
                queryParams: {
                    latitude: 'number (required, -90 to 90)',
                    longitude: 'number (required, -180 to 180)'
                }
            }
        }
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({
        success: false,
        message: 'Internal server error'
    });
});

// Handle 404
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint not found'
    });
});

// Start server
const startServer = async () => {
    try {
        // Test database connection
        await testConnection();
        
        app.listen(PORT, () => {
            console.log(`🚀 Server is running on port ${PORT}`);
            console.log(`📡 API Base URL: http://localhost:${PORT}/api`);
            console.log(`📚 Documentation: http://localhost:${PORT}/`);
            console.log(`❤️  Health Check: http://localhost:${PORT}/health`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};

startServer();
