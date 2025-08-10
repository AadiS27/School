const { pool } = require('../config/database');
const { calculateDistance } = require('../utils/location');

class SchoolService {
    /**
     * Add a new school to the database
     * @param {Object} schoolData - { name, address, latitude, longitude }
     * @returns {Promise<Object>} Result object with success status and data/error
     */
    static async addSchool(schoolData) {
        try {
            const { name, address, latitude, longitude } = schoolData;
            
            const [result] = await pool.execute(
                'INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)',
                [name.trim(), address.trim(), latitude, longitude]
            );

            return {
                success: true,
                data: {
                    id: result.insertId,
                    message: 'School added successfully'
                }
            };
        } catch (error) {
            console.error('Error adding school:', error);
            return {
                success: false,
                error: 'Failed to add school to database'
            };
        }
    }

    /**
     * Get all schools sorted by distance from user location
     * @param {number} userLat - User's latitude
     * @param {number} userLon - User's longitude
     * @returns {Promise<Object>} Result object with success status and data/error
     */
    static async getSchoolsByDistance(userLat, userLon) {
        try {
            const [schools] = await pool.execute(
                'SELECT id, name, address, latitude, longitude FROM schools'
            );

            if (schools.length === 0) {
                return {
                    success: true,
                    data: []
                };
            }

            // Calculate distance for each school and sort
            const schoolsWithDistance = schools.map(school => {
                const distance = calculateDistance(
                    userLat, 
                    userLon, 
                    school.latitude, 
                    school.longitude
                );

                return {
                    id: school.id,
                    name: school.name,
                    address: school.address,
                    latitude: school.latitude,
                    longitude: school.longitude,
                    distance: distance
                };
            });

            // Sort by distance (closest first)
            schoolsWithDistance.sort((a, b) => a.distance - b.distance);

            return {
                success: true,
                data: schoolsWithDistance
            };
        } catch (error) {
            console.error('Error fetching schools:', error);
            return {
                success: false,
                error: 'Failed to fetch schools from database'
            };
        }
    }

    /**
     * Get school by ID
     * @param {number} schoolId 
     * @returns {Promise<Object>} Result object with success status and data/error
     */
    static async getSchoolById(schoolId) {
        try {
            const [schools] = await pool.execute(
                'SELECT id, name, address, latitude, longitude FROM schools WHERE id = ?',
                [schoolId]
            );

            if (schools.length === 0) {
                return {
                    success: false,
                    error: 'School not found'
                };
            }

            return {
                success: true,
                data: schools[0]
            };
        } catch (error) {
            console.error('Error fetching school:', error);
            return {
                success: false,
                error: 'Failed to fetch school from database'
            };
        }
    }

    /**
     * Get all schools without distance calculation
     * @returns {Promise<Object>} Result object with success status and data/error
     */
    static async getAllSchools() {
        try {
            const [schools] = await pool.execute(
                'SELECT id, name, address, latitude, longitude FROM schools ORDER BY name'
            );

            return {
                success: true,
                data: schools
            };
        } catch (error) {
            console.error('Error fetching all schools:', error);
            return {
                success: false,
                error: 'Failed to fetch schools from database'
            };
        }
    }
}

module.exports = SchoolService;
