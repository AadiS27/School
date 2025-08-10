const { isValidCoordinates } = require('./location');

/**
 * Validate school data for adding a new school
 * @param {Object} schoolData 
 * @returns {Object} { isValid: boolean, errors: string[] }
 */
function validateSchoolData(schoolData) {
    const errors = [];
    const { name, address, latitude, longitude } = schoolData;

    // Validate name
    if (!name || typeof name !== 'string' || name.trim().length === 0) {
        errors.push('Name is required and must be a non-empty string');
    } else if (name.trim().length > 255) {
        errors.push('Name must be less than 255 characters');
    }

    // Validate address
    if (!address || typeof address !== 'string' || address.trim().length === 0) {
        errors.push('Address is required and must be a non-empty string');
    } else if (address.trim().length > 500) {
        errors.push('Address must be less than 500 characters');
    }

    // Validate latitude
    if (latitude === undefined || latitude === null) {
        errors.push('Latitude is required');
    } else if (typeof latitude !== 'number' || isNaN(latitude)) {
        errors.push('Latitude must be a valid number');
    } else if (!isValidCoordinates(latitude, longitude || 0)) {
        errors.push('Latitude must be between -90 and 90 degrees');
    }

    // Validate longitude
    if (longitude === undefined || longitude === null) {
        errors.push('Longitude is required');
    } else if (typeof longitude !== 'number' || isNaN(longitude)) {
        errors.push('Longitude must be a valid number');
    } else if (!isValidCoordinates(latitude || 0, longitude)) {
        errors.push('Longitude must be between -180 and 180 degrees');
    }

    return {
        isValid: errors.length === 0,
        errors
    };
}

/**
 * Validate user coordinates for listing schools
 * @param {string|number} latitude 
 * @param {string|number} longitude 
 * @returns {Object} { isValid: boolean, errors: string[], lat: number, lon: number }
 */
function validateUserCoordinates(latitude, longitude) {
    const errors = [];
    let lat, lon;

    // Convert and validate latitude
    lat = parseFloat(latitude);
    if (isNaN(lat)) {
        errors.push('Latitude must be a valid number');
    } else if (!isValidCoordinates(lat, 0)) {
        errors.push('Latitude must be between -90 and 90 degrees');
    }

    // Convert and validate longitude
    lon = parseFloat(longitude);
    if (isNaN(lon)) {
        errors.push('Longitude must be a valid number');
    } else if (!isValidCoordinates(0, lon)) {
        errors.push('Longitude must be between -180 and 180 degrees');
    }

    return {
        isValid: errors.length === 0,
        errors,
        lat: isNaN(lat) ? null : lat,
        lon: isNaN(lon) ? null : lon
    };
}

module.exports = {
    validateSchoolData,
    validateUserCoordinates
};
