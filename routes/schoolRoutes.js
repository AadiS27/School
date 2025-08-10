const express = require('express');
const SchoolController = require('../controllers/schoolController');

const router = express.Router();

// Add a new school
router.post('/addSchool', SchoolController.addSchool);

// List schools sorted by distance from user location
router.get('/listSchools', SchoolController.listSchools);

// Get school by ID
router.get('/schools/:id', SchoolController.getSchoolById);

// Get all schools (without distance sorting)
router.get('/schools', SchoolController.getAllSchools);

module.exports = router;
