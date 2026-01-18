# Social Media Chat Application

A simple, secure web-based chat application built with React, Node.js, and PostgreSQL.

## Features

- User registration and authentication
- User discovery and search
- One-to-one messaging
- Real-time chat interface
- Secure password handling
- Protected routes

## Tech Stack

- **Frontend**: React with Vite
- **Backend**: Node.js with Express
- **Database**: PostgreSQL
- **Authentication**: JWT tokens
- **Password Hashing**: bcrypt

## Project Structure

```
chat-app/
├── frontend/          # React frontend
├── backend/           # Express backend
├── database/          # Database schema
└── README.md
```

## Quick Start

1. **Prerequisites**
   - Node.js (v16 or higher)
   - PostgreSQL (v12 or higher)
   - npm or yarn

2. **Database Setup**
   ```bash
   # Install PostgreSQL and create database
   createdb chatapp
   
   # Run schema to create tables
   psql chatapp < database/schema.sql
   ```

3. **Backend Setup**
   ```bash
   cd backend
   npm install
   
   # Copy environment file and configure
   cp .env.example .env
   # Edit .env with your database URL and JWT secret
   
   # Start development server
   npm run dev
   ```

4. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   
   # Copy environment file
   cp .env.example .env
   # Edit .env if your backend runs on different port
   
   # Start development server
   npm run dev
   ```

5. **Access Application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3000

## Environment Variables

Create `.env` files in both frontend and backend directories:

**Backend (.env)**:
```
DATABASE_URL=postgresql://username:password@localhost:5432/chatapp
JWT_SECRET=your-secret-key
PORT=3000
```

**Frontend (.env)**:
```
VITE_API_URL=http://localhost:3000
```

## API Endpoints

- `POST /auth/signup` - User registration
- `POST /auth/login` - User login
- `POST /auth/logout` - User logout
- `GET /users` - Get all users (authenticated)
- `GET /users/search?email=` - Search users by email
- `POST /chats` - Create or get chat between users
- `GET /chats/:chatId/messages` - Get chat messages
- `POST /messages` - Send message

## Security Features

- Password hashing with bcrypt
- JWT authentication
- Protected routes
- Input validation and sanitization
- Chat access control