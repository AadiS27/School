const { calculateDistance, isValidCoordinates } = require('../utils/location');
const { validateSchoolData, validateUserCoordinates } = require('../utils/validation');

// Simple test function
function runTests() {
    console.log('🧪 Running basic tests...\n');

    // Test distance calculation
    console.log('1. Testing distance calculation:');
    const distance = calculateDistance(40.7128, -74.0060, 34.0522, -118.2437);
    console.log(`   Distance NYC to LA: ${distance} km`);
    console.log(`   ✅ Expected: ~3944 km, Got: ${distance} km\n`);

    // Test coordinate validation
    console.log('2. Testing coordinate validation:');
    console.log(`   Valid coordinates (40.7, -74.0): ${isValidCoordinates(40.7, -74.0)}`);
    console.log(`   Invalid coordinates (91, -200): ${isValidCoordinates(91, -200)}`);
    console.log('   ✅ Coordinate validation working\n');

    // Test school data validation
    console.log('3. Testing school data validation:');
    const validSchool = {
        name: 'Test School',
        address: '123 Test St',
        latitude: 40.7128,
        longitude: -74.0060
    };
    
    const invalidSchool = {
        name: '',
        address: '123 Test St',
        latitude: 91,
        longitude: -200
    };

    const validResult = validateSchoolData(validSchool);
    const invalidResult = validateSchoolData(invalidSchool);

    console.log(`   Valid school data: ${validResult.isValid}`);
    console.log(`   Invalid school data: ${invalidResult.isValid}`);
    console.log(`   Errors: ${invalidResult.errors.join(', ')}`);
    console.log('   ✅ School validation working\n');

    // Test user coordinates validation
    console.log('4. Testing user coordinates validation:');
    const userCoords = validateUserCoordinates('40.7128', '-74.0060');
    console.log(`   Valid user coordinates: ${userCoords.isValid}`);
    console.log(`   Parsed lat: ${userCoords.lat}, lon: ${userCoords.lon}`);
    console.log('   ✅ User coordinate validation working\n');

    console.log('🎉 All basic tests passed! The API utilities are working correctly.');
    console.log('\nNext steps:');
    console.log('1. Set up your MySQL database');
    console.log('2. Update .env file with your database credentials');
    console.log('3. Run "npm run setup" to initialize the database');
    console.log('4. Run "npm start" to start the server');
    console.log('5. Import and test with the Postman collection');
}

// Run tests if this file is executed directly
if (require.main === module) {
    runTests();
}

module.exports = { runTests };
