# BlogSpace - Full-Featured Blogging Platform

A modern, full-stack blogging platform built with React, Node.js, Express.js, and MongoDB.

## Features

### Authentication & Security
- JWT-based authentication with secure password hashing (bcrypt)
- Protected routes and middleware for authorization
- Role-based access control (user/admin)
- Session management with automatic token refresh

### User Management
- Complete user profiles with bio, profile pictures, and social stats
- Follow/unfollow system with real-time updates
- User discovery and suggested follows
- Profile privacy settings

### Content Management
- Rich post creation with markdown support
- Draft and publish workflow
- Image uploads with Cloudinary integration
- Tag system for post categorization
- Advanced search and filtering
- Pagination for optimal performance

### Social Features
- Like and unlike posts with real-time updates
- Nested commenting system with replies
- Real-time notifications for user interactions
- Activity feeds and user timelines

### Admin Features
- Database seeding scripts for initial data
- User and content management
- System monitoring and analytics

## Tech Stack

### Frontend
- React 18 with JSX
- React Router for navigation
- Context API for state management
- Tailwind CSS for styling
- Lucide React for icons

### Backend
- Node.js with Express.js
- MongoDB with Mongoose ODM
- JWT for authentication
- Socket.IO for real-time features
- Cloudinary for image management
- Nodemailer for email services

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd blogspace
```

2. **Install Backend Dependencies**
```bash
cd backend
npm install
```

3. **Install Frontend Dependencies**
```bash
cd ../frontend
npm install
```

4. **Environment Setup**

Create `.env` in the backend directory:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/blogspace
JWT_SECRET=your-super-secure-jwt-secret-key-here
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000

# Email Configuration
EMAIL_FROM=noreply@blogspace.com
EMAIL_SERVICE_API_KEY=your-email-service-api-key

# Image Upload (Cloudinary)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

5. **Database Setup**

Start MongoDB and seed the database:
```bash
cd backend
npm run seed
```

6. **Start the Application**

Backend (Terminal 1):
```bash
cd backend
npm run dev
```

Frontend (Terminal 2):
```bash
cd frontend
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user

### Posts
- `GET /api/posts` - Get all posts (with pagination/search)
- `GET /api/posts/:id` - Get single post
- `POST /api/posts` - Create new post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post
- `POST /api/posts/:id/like` - Toggle like

### Users
- `GET /api/users/profile/:username` - Get user profile
- `PUT /api/users/profile` - Update profile
- `POST /api/users/upload-avatar` - Upload profile picture

### Follow System
- `POST /api/follow/:userId` - Follow/unfollow user
- `GET /api/follow/followers/:username` - Get followers
- `GET /api/follow/following/:username` - Get following

### Comments
- `GET /api/comments/post/:postId` - Get post comments
- `POST /api/comments/post/:postId` - Add comment
- `POST /api/comments/:id/reply` - Reply to comment

### Notifications
- `GET /api/notifications` - Get notifications
- `PUT /api/notifications/:id/read` - Mark as read
- `PUT /api/notifications/read-all` - Mark all as read

## Testing

Run the test suite:
```bash
cd backend
npm test
```

## Deployment

### Backend Deployment
1. Set production environment variables
2. Build the application: `npm run build`
3. Deploy to your preferred platform (Heroku, DigitalOcean, AWS, etc.)

### Frontend Deployment
1. Update API URLs in the environment configuration
2. Build the application: `npm run build`
3. Deploy to Netlify, Vercel, or your preferred static hosting

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue on GitHub or contact the development team.