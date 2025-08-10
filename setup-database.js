const mysql = require('mysql2/promise');
require('dotenv').config();

async function setupDatabase() {
    let connection;
    
    try {
        // Connect to MySQL server (without specifying database)
        connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD
        });

        console.log('✅ Connected to MySQL server');

        // Create database if it doesn't exist
        await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`);
        console.log(`✅ Database '${process.env.DB_NAME}' created/verified`);

        // Use the database
        await connection.query(`USE ${process.env.DB_NAME}`);

        // Create schools table
        const createTableQuery = `
            CREATE TABLE IF NOT EXISTS schools (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                address VARCHAR(500) NOT NULL,
                latitude FLOAT NOT NULL,
                longitude FLOAT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            )
        `;

        await connection.query(createTableQuery);
        console.log('✅ Schools table created/verified');

        // Create indexes using query instead of execute for better compatibility
        try {
            await connection.query('CREATE INDEX IF NOT EXISTS idx_location ON schools(latitude, longitude)');
        } catch (err) {
            if (!err.message.includes('Duplicate key name')) {
                console.log('ℹ️  Location index may already exist');
            }
        }
        
        try {
            await connection.query('CREATE INDEX IF NOT EXISTS idx_name ON schools(name)');
        } catch (err) {
            if (!err.message.includes('Duplicate key name')) {
                console.log('ℹ️  Name index may already exist');
            }
        }
        console.log('✅ Database indexes created/verified');

        // Check if sample data exists
        const [rows] = await connection.query('SELECT COUNT(*) as count FROM schools');
        const count = rows[0].count;

        if (count === 0) {
            // Insert sample data
            const sampleData = [
                ['Central High School', '123 Main St, New York, NY', 40.7128, -74.0060],
                ['Westside Elementary', '456 Oak Ave, Los Angeles, CA', 34.0522, -118.2437],
                ['Northside Academy', '789 Pine Rd, Chicago, IL', 41.8781, -87.6298],
                ['Riverside School', '321 River Dr, Miami, FL', 25.7617, -80.1918],
                ['Mountain View School', '654 Hill St, Denver, CO', 39.7392, -104.9903]
            ];

            for (const [name, address, lat, lon] of sampleData) {
                await connection.execute(
                    'INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)',
                    [name, address, lat, lon]
                );
            }

            console.log('✅ Sample data inserted');
        } else {
            console.log(`ℹ️  Database already contains ${count} schools`);
        }

        console.log('\n🎉 Database setup completed successfully!');
        console.log('\nNext steps:');
        console.log('1. Update your .env file with correct database credentials');
        console.log('2. Run "npm start" to start the server');
        console.log('3. Test the API endpoints using the Postman collection');

    } catch (error) {
        console.error('❌ Database setup failed:', error.message);
        console.log('\nTroubleshooting:');
        console.log('1. Make sure MySQL server is running');
        console.log('2. Verify database credentials in .env file');
        console.log('3. Ensure the MySQL user has CREATE DATABASE privileges');
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

setupDatabase();
