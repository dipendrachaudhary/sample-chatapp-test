# Setup Instructions

## Prerequisites

- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn package manager

## Step-by-Step Setup

### 1. Clone and Navigate

```bash
# If you have the project files, navigate to the project directory
cd chat-app
```

### 2. Database Setup

```bash
# Install PostgreSQL (if not already installed)
# On macOS with Homebrew:
brew install postgresql
brew services start postgresql

# On Ubuntu/Debian:
sudo apt update
sudo apt install postgresql postgresql-contrib

# Create database
createdb chatapp

# Run the schema to create tables
psql chatapp < database/schema.sql
```

### 3. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env file with your configuration:
# DATABASE_URL=postgresql://username:password@localhost:5432/chatapp
# JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
# PORT=3000
# NODE_ENV=development
# FRONTEND_URL=http://localhost:5173

# Start the backend server
npm run dev
```

The backend will start on http://localhost:3000

### 4. Frontend Setup

```bash
# Open a new terminal and navigate to frontend
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env file if needed:
# VITE_API_URL=http://localhost:3000

# Start the frontend development server
npm run dev
```

The frontend will start on http://localhost:5173

### 5. Test the Application

1. Open your browser and go to http://localhost:5173
2. Click "Sign up" to create a new account
3. Create at least 2 accounts to test messaging
4. Log in with one account and navigate to the Users page
5. Click on another user to start a chat
6. Send messages back and forth

## Troubleshooting

### Database Connection Issues

- Ensure PostgreSQL is running: `brew services start postgresql` (macOS) or `sudo systemctl start postgresql` (Linux)
- Check if the database exists: `psql -l | grep chatapp`
- Verify connection string in backend/.env

### Port Conflicts

- If port 3000 is in use, change PORT in backend/.env
- If port 5173 is in use, Vite will automatically suggest an alternative

### CORS Issues

- Ensure FRONTEND_URL in backend/.env matches your frontend URL
- Check that both servers are running

### JWT Token Issues

- Make sure JWT_SECRET in backend/.env is set to a secure random string
- Clear browser localStorage if you encounter auth issues

## Production Deployment

For production deployment:

1. Set NODE_ENV=production in backend/.env
2. Use a secure JWT_SECRET
3. Configure proper database connection with SSL
4. Build the frontend: `npm run build`
5. Serve the built frontend files
6. Use a process manager like PM2 for the backend
7. Set up proper HTTPS and security headers

## Security Notes

- Change the default JWT_SECRET in production
- Use environment variables for all sensitive configuration
- Enable HTTPS in production
- Consider rate limiting for API endpoints
- Validate and sanitize all user inputs
- Use proper database connection pooling