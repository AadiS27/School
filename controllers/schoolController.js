const SchoolService = require('../services/schoolService');
const { validateSchoolData, validateUserCoordinates } = require('../utils/validation');

class SchoolController {
    /**
     * Add a new school
     * POST /addSchool
     */
    static async addSchool(req, res) {
        try {
            const { name, address, latitude, longitude } = req.body;

            // Validate input data
            const validation = validateSchoolData({ name, address, latitude, longitude });
            if (!validation.isValid) {
                return res.status(400).json({
                    success: false,
                    message: 'Validation failed',
                    errors: validation.errors
                });
            }

            // Add school to database
            const result = await SchoolService.addSchool({ name, address, latitude, longitude });

            if (result.success) {
                return res.status(201).json({
                    success: true,
                    message: result.data.message,
                    data: {
                        id: result.data.id,
                        name: name.trim(),
                        address: address.trim(),
                        latitude,
                        longitude
                    }
                });
            } else {
                return res.status(500).json({
                    success: false,
                    message: result.error
                });
            }
        } catch (error) {
            console.error('Error in addSchool controller:', error);
            return res.status(500).json({
                success: false,
                message: 'Internal server error'
            });
        }
    }

    /**
     * Get schools sorted by distance from user location
     * GET /listSchools
     */
    static async listSchools(req, res) {
        try {
            const { latitude, longitude } = req.query;

            // Validate user coordinates
            const validation = validateUserCoordinates(latitude, longitude);
            if (!validation.isValid) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid coordinates',
                    errors: validation.errors
                });
            }

            // Get schools sorted by distance
            const result = await SchoolService.getSchoolsByDistance(validation.lat, validation.lon);

            if (result.success) {
                return res.status(200).json({
                    success: true,
                    message: 'Schools retrieved successfully',
                    userLocation: {
                        latitude: validation.lat,
                        longitude: validation.lon
                    },
                    data: result.data
                });
            } else {
                return res.status(500).json({
                    success: false,
                    message: result.error
                });
            }
        } catch (error) {
            console.error('Error in listSchools controller:', error);
            return res.status(500).json({
                success: false,
                message: 'Internal server error'
            });
        }
    }

    /**
     * Get school by ID
     * GET /schools/:id
     */
    static async getSchoolById(req, res) {
        try {
            const { id } = req.params;
            const schoolId = parseInt(id);

            if (isNaN(schoolId) || schoolId <= 0) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid school ID'
                });
            }

            const result = await SchoolService.getSchoolById(schoolId);

            if (result.success) {
                return res.status(200).json({
                    success: true,
                    message: 'School retrieved successfully',
                    data: result.data
                });
            } else {
                return res.status(404).json({
                    success: false,
                    message: result.error
                });
            }
        } catch (error) {
            console.error('Error in getSchoolById controller:', error);
            return res.status(500).json({
                success: false,
                message: 'Internal server error'
            });
        }
    }

    /**
     * Get all schools without distance calculation
     * GET /schools
     */
    static async getAllSchools(req, res) {
        try {
            const result = await SchoolService.getAllSchools();

            if (result.success) {
                return res.status(200).json({
                    success: true,
                    message: 'Schools retrieved successfully',
                    data: result.data
                });
            } else {
                return res.status(500).json({
                    success: false,
                    message: result.error
                });
            }
        } catch (error) {
            console.error('Error in getAllSchools controller:', error);
            return res.status(500).json({
                success: false,
                message: 'Internal server error'
            });
        }
    }
}

module.exports = SchoolController;
