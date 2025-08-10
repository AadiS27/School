# Deployment Guide - School Management API

This guide covers deploying the School Management API to various hosting platforms.

## Option 1: Railway (Recommended)

Railway offers easy deployment with integrated MySQL database.

### Steps:

1. **Create Railway Account**
   - Go to [railway.app](https://railway.app)
   - Sign up with GitHub

2. **Deploy from GitHub**
   - Push your code to GitHub
   - Connect Railway to your GitHub repository
   - Railway will automatically detect it's a Node.js project

3. **Add MySQL Database**
   - In Railway dashboard, click "New" → "Database" → "MySQL"
   - Railway will provide connection details

4. **Configure Environment Variables**
   - In Railway project settings, add environment variables:
   ```
   DB_HOST=<mysql-host-from-railway>
   DB_USER=<mysql-user-from-railway>
   DB_PASSWORD=<mysql-password-from-railway>
   DB_NAME=<mysql-database-from-railway>
   PORT=3000
   ```

5. **Deploy**
   - Railway automatically deploys on git push
   - Your API will be available at: `https://your-app-name.railway.app`

## Option 2: Render

### Steps:

1. **Create Render Account**
   - Go to [render.com](https://render.com)
   - Sign up with GitHub

2. **Create Database**
   - Create a new PostgreSQL database (or external MySQL)
   - Note the connection details

3. **Deploy Web Service**
   - Create new "Web Service"
   - Connect to your GitHub repository
   - Set build command: `npm install`
   - Set start command: `npm start`

4. **Environment Variables**
   ```
   DB_HOST=<your-db-host>
   DB_USER=<your-db-user>
   DB_PASSWORD=<your-db-password>
   DB_NAME=<your-db-name>
   PORT=10000
   ```

## Option 3: Heroku

### Steps:

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   heroku login
   ```

2. **Create Heroku App**
   ```bash
   heroku create your-school-api
   ```

3. **Add MySQL Database**
   ```bash
   heroku addons:create jawsdb:kitefin
   ```

4. **Configure Environment Variables**
   ```bash
   heroku config:set DB_HOST=your-db-host
   heroku config:set DB_USER=your-db-user
   heroku config:set DB_PASSWORD=your-db-password
   heroku config:set DB_NAME=your-db-name
   ```

5. **Deploy**
   ```bash
   git push heroku main
   ```

## Option 4: Vercel (Serverless)

For serverless deployment, you'll need to modify the structure slightly.

### Steps:

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Create vercel.json**
   ```json
   {
     "version": 2,
     "builds": [
       {
         "src": "server.js",
         "use": "@vercel/node"
       }
     ],
     "routes": [
       {
         "src": "/(.*)",
         "dest": "/server.js"
       }
     ]
   }
   ```

3. **Deploy**
   ```bash
   vercel
   ```

## Database Setup After Deployment

After deploying, run the database setup:

1. **Update .env with production database credentials**

2. **Run setup script locally** (connecting to production DB):
   ```bash
   npm run setup
   ```

3. **Or manually run SQL commands** in your database console:
   ```sql
   CREATE DATABASE IF NOT EXISTS school_management;
   USE school_management;
   
   CREATE TABLE IF NOT EXISTS schools (
       id INT AUTO_INCREMENT PRIMARY KEY,
       name VARCHAR(255) NOT NULL,
       address VARCHAR(500) NOT NULL,
       latitude FLOAT NOT NULL,
       longitude FLOAT NOT NULL,
       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
       updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
   );
   
   CREATE INDEX idx_location ON schools(latitude, longitude);
   CREATE INDEX idx_name ON schools(name);
   ```

## Environment Variables for Production

```env
DB_HOST=your-production-db-host
DB_USER=your-production-db-user
DB_PASSWORD=your-production-db-password
DB_NAME=school_management
PORT=3000
NODE_ENV=production
```

## Testing Production Deployment

1. **Update Postman Collection**
   - Change `baseUrl` variable to your production URL
   - Example: `https://your-app-name.railway.app`

2. **Test Endpoints**
   - Health check: `GET /health`
   - Add school: `POST /api/addSchool`
   - List schools: `GET /api/listSchools`

3. **Monitor Logs**
   - Check platform-specific logs for any errors
   - Railway: Dashboard → Deployments → Logs
   - Render: Dashboard → Events
   - Heroku: `heroku logs --tail`

## Performance Considerations

1. **Database Connection Pool**
   - Already configured in `config/database.js`
   - Adjust `connectionLimit` based on your hosting plan

2. **CORS Configuration**
   - Update CORS settings for production domains

3. **Rate Limiting** (Optional)
   ```bash
   npm install express-rate-limit
   ```
   
   Add to server.js:
   ```javascript
   const rateLimit = require('express-rate-limit');
   
   const limiter = rateLimit({
     windowMs: 15 * 60 * 1000, // 15 minutes
     max: 100 // limit each IP to 100 requests per windowMs
   });
   
   app.use(limiter);
   ```

## SSL and Security

Most hosting platforms automatically provide SSL certificates. For additional security:

1. **Helmet.js** for security headers:
   ```bash
   npm install helmet
   ```

2. **Environment Variables**
   - Never commit sensitive data to git
   - Use platform-specific environment variable management

## Monitoring and Maintenance

1. **Error Monitoring**: Consider services like Sentry
2. **Uptime Monitoring**: Use services like UptimeRobot
3. **Database Backups**: Enable on your hosting platform
4. **Log Management**: Most platforms provide built-in logging

## Cost Estimation

- **Railway**: Free tier available, ~$5-20/month for production
- **Render**: Free tier available, ~$7-25/month for production
- **Heroku**: ~$7-25/month (no free tier as of 2022)
- **Vercel**: Free tier available, pay for usage

Choose based on your traffic expectations and budget requirements.
