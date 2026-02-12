<<<<<<< HEAD
# MERN Internship Task

A professional user management application built with the MERN stack.

## Features
- User CRUD operations (Create, Read, Update, Delete)
- Professional UI with modern design
- Form validation and error handling
- Profile picture upload and management
- Search functionality
- CSV export capability
- Responsive design for all devices

## Tech Stack
- **Frontend**: React, React Router, Bootstrap 5, React Bootstrap Icons
- **Backend**: Node.js, Express, MongoDB
- **File Upload**: Multer for image handling
- **Validation**: Custom validation utilities

## Project Structure
```
mern-internship-task/
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── server.js
└── client/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── services/
    │   └── utils/
    ├── public/
    └── package.json
```

## Getting Started

### Prerequisites
- Node.js and npm installed
- MongoDB running locally
- Git for version control

### Installation
1. Clone the repository
2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```
3. Install frontend dependencies:
   ```bash
   cd client
   npm install
   ```

### Development
1. Start MongoDB
2. Start backend server:
   ```bash
   cd backend
   npm start
   ```
3. Start frontend development server:
   ```bash
   cd client
   npm run dev
   ```

### Environment Variables
Backend (.env):
```
PORT=4000
MONGODB_URI=mongodb://localhost:27017/merndb
```

### API Endpoints
- `GET /api/users` - Get all users with pagination
- `POST /api/users` - Create new user
- `GET /api/users/search` - Search users
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user
- `GET /api/users/export` - Export users to CSV

## Deployment
This application is configured for deployment on Render.com with automatic builds from the main branch.
=======
# mern-user-app
>>>>>>> f992dd68a201ec5eb5a88160b911a1b26ef5d835
