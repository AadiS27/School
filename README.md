# School Management API

A RESTful API system for managing school data with location-based sorting functionality. Built with Node.js, Express.js, and MySQL.

## Features

- **Add Schools**: Add new schools with validation
- **Location-based Search**: Get schools sorted by distance from user location
- **Data Validation**: Comprehensive input validation for all endpoints
- **Error Handling**: Proper error responses with meaningful messages
- **Distance Calculation**: Uses Haversine formula for accurate distance calculation

## Prerequisites

- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd school-management-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Copy `.env.example` to `.env`
   - Update database credentials:
   ```env
   DB_HOST=localhost
   DB_USER=your_mysql_username
   DB_PASSWORD=your_mysql_password
   DB_NAME=school_management
   PORT=3000
   ```

4. **Set up the database**
   - Create MySQL database and run the schema:
   ```bash
   mysql -u your_username -p < database/schema.sql
   ```

5. **Start the server**
   ```bash
   # Development
   npm run dev

   # Production
   npm start
   ```

## API Endpoints

### Base URL
```
http://localhost:3000/api
```

### 1. Add School
**Endpoint:** `POST /addSchool`

**Description:** Add a new school to the database

**Request Body:**
```json
{
    "name": "Green Valley High School",
    "address": "123 Education Street, Springfield, IL 62701",
    "latitude": 39.7817,
    "longitude": -89.6501
}
```

**Validation Rules:**
- `name`: Required, non-empty string, max 255 characters
- `address`: Required, non-empty string, max 500 characters
- `latitude`: Required number, -90 to 90
- `longitude`: Required number, -180 to 180

**Success Response (201):**
```json
{
    "success": true,
    "message": "School added successfully",
    "data": {
        "id": 6,
        "name": "Green Valley High School",
        "address": "123 Education Street, Springfield, IL 62701",
        "latitude": 39.7817,
        "longitude": -89.6501
    }
}
```

**Error Response (400):**
```json
{
    "success": false,
    "message": "Validation failed",
    "errors": [
        "Name is required and must be a non-empty string",
        "Latitude must be between -90 and 90 degrees"
    ]
}
```

### 2. List Schools by Distance
**Endpoint:** `GET /listSchools`

**Description:** Get all schools sorted by distance from user's location

**Query Parameters:**
- `latitude`: User's latitude (-90 to 90)
- `longitude`: User's longitude (-180 to 180)

**Example:**
```
GET /listSchools?latitude=40.7128&longitude=-74.0060
```

**Success Response (200):**
```json
{
    "success": true,
    "message": "Schools retrieved successfully",
    "userLocation": {
        "latitude": 40.7128,
        "longitude": -74.006
    },
    "data": [
        {
            "id": 1,
            "name": "Central High School",
            "address": "123 Main St, New York, NY",
            "latitude": 40.7128,
            "longitude": -74.006,
            "distance": 0
        },
        {
            "id": 4,
            "name": "Riverside School",
            "address": "321 River Dr, Miami, FL",
            "latitude": 25.7617,
            "longitude": -80.1918,
            "distance": 1759.69
        }
    ]
}
```

### 3. Get All Schools
**Endpoint:** `GET /schools`

**Description:** Get all schools without distance calculation

**Success Response (200):**
```json
{
    "success": true,
    "message": "Schools retrieved successfully",
    "data": [
        {
            "id": 1,
            "name": "Central High School",
            "address": "123 Main St, New York, NY",
            "latitude": 40.7128,
            "longitude": -74.006
        }
    ]
}
```

### 4. Get School by ID
**Endpoint:** `GET /schools/:id`

**Description:** Get a specific school by its ID

**Success Response (200):**
```json
{
    "success": true,
    "message": "School retrieved successfully",
    "data": {
        "id": 1,
        "name": "Central High School",
        "address": "123 Main St, New York, NY",
        "latitude": 40.7128,
        "longitude": -74.006
    }
}
```

## Database Schema

### Schools Table
```sql
CREATE TABLE schools (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(500) NOT NULL,
    latitude FLOAT NOT NULL,
    longitude FLOAT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## Distance Calculation

The API uses the Haversine formula to calculate the great-circle distance between two points on Earth:

```javascript
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Radius of Earth in kilometers
    const dLat = toRadians(lat2 - lat1);
    const dLon = toRadians(lon2 - lon1);
    
    const a = 
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Distance in kilometers
}
```

## Error Handling

All endpoints return consistent error responses:

```json
{
    "success": false,
    "message": "Error description",
    "errors": ["Detailed error messages"] // Optional
}
```

**HTTP Status Codes:**
- `200`: Success
- `201`: Created
- `400`: Bad Request (validation errors)
- `404`: Not Found
- `500`: Internal Server Error

## Testing with Postman

1. Import the Postman collection from `postman/School_Management_API.postman_collection.json`
2. Set the `baseUrl` variable to your server URL (default: `http://localhost:3000`)
3. Run the requests to test the API

## Project Structure

```
school-management-api/
├── config/
│   └── database.js          # Database connection configuration
├── controllers/
│   └── schoolController.js  # API controllers
├── database/
│   └── schema.sql          # Database schema and sample data
├── postman/
│   └── School_Management_API.postman_collection.json
├── routes/
│   └── schoolRoutes.js     # API routes
├── services/
│   └── schoolService.js    # Business logic
├── utils/
│   ├── location.js         # Distance calculation utilities
│   └── validation.js      # Input validation utilities
├── .env                    # Environment variables
├── .gitignore
├── package.json
├── README.md
└── server.js              # Main server file
```

## Deployment

For production deployment, consider:

1. **Environment Variables**: Ensure all sensitive data is in environment variables
2. **Database**: Use a managed MySQL service (AWS RDS, Google Cloud SQL, etc.)
3. **Hosting**: Deploy to platforms like:
   - Heroku
   - Railway
   - Render
   - AWS Elastic Beanstalk
   - Google Cloud Run

## License

MIT License
