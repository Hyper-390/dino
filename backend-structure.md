# Complete Backend Structure for BlogSpace

## Project Structure
```
backend/
├── server.js
├── package.json
├── .env
├── config/
│   ├── database.js
│   └── jwt.js
├── models/
│   ├── User.js
│   ├── Post.js
│   ├── Comment.js
│   ├── Notification.js
│   └── Follow.js
├── routes/
│   ├── auth.js
│   ├── users.js
│   ├── posts.js
│   ├── comments.js
│   ├── notifications.js
│   └── follow.js
├── controllers/
│   ├── authController.js
│   ├── userController.js
│   ├── postController.js
│   ├── commentController.js
│   ├── notificationController.js
│   └── followController.js
├── middleware/
│   ├── auth.js
│   ├── errorHandler.js
│   └── validation.js
├── services/
│   ├── emailService.js
│   └── notificationService.js
├── utils/
│   ├── helpers.js
│   └── constants.js
├── seeds/
│   ├── seedUsers.js
│   ├── seedPosts.js
│   └── index.js
└── tests/
    ├── auth.test.js
    ├── posts.test.js
    └── follow.test.js
```

## Environment Variables (.env)
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/blogspace
JWT_SECRET=your-super-secure-jwt-secret-key-here
JWT_EXPIRE=7d
EMAIL_FROM=noreply@blogspace.com
EMAIL_SERVICE_API_KEY=your-email-service-api-key
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

## Package.json
```json
{
  "name": "blogspace-backend",
  "version": "1.0.0",
  "description": "BlogSpace backend API",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "test": "jest",
    "seed": "node seeds/index.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "mongoose": "^7.0.0",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.0",
    "cors": "^2.8.5",
    "helmet": "^6.0.1",
    "express-rate-limit": "^6.7.0",
    "express-validator": "^6.15.0",
    "multer": "^1.4.5",
    "cloudinary": "^1.37.0",
    "socket.io": "^4.6.0",
    "nodemailer": "^6.9.0",
    "dotenv": "^16.0.3"
  },
  "devDependencies": {
    "nodemon": "^2.0.22",
    "jest": "^29.5.0",
    "supertest": "^6.3.3"
  }
}
```

## API Endpoints Documentation

### Authentication Routes (`/api/auth`)
- `POST /register` - Register new user
- `POST /login` - User login
- `POST /logout` - User logout
- `GET /me` - Get current user profile
- `PUT /update-password` - Update user password

### User Routes (`/api/users`)
- `GET /profile/:username` - Get user profile by username
- `PUT /profile` - Update current user profile
- `GET /suggested` - Get suggested users to follow
- `POST /upload-avatar` - Upload profile picture

### Post Routes (`/api/posts`)
- `GET /` - Get all posts (with pagination and search)
- `GET /:id` - Get single post by ID
- `POST /` - Create new post
- `PUT /:id` - Update post
- `DELETE /:id` - Delete post
- `GET /user/:username` - Get posts by user
- `POST /:id/like` - Toggle like on post
- `GET /drafts` - Get current user's draft posts

### Comment Routes (`/api/comments`)
- `GET /post/:postId` - Get comments for a post
- `POST /post/:postId` - Add comment to post
- `PUT /:id` - Update comment
- `DELETE /:id` - Delete comment
- `POST /:id/reply` - Reply to comment

### Follow Routes (`/api/follow`)
- `POST /:userId` - Follow/unfollow user
- `GET /followers/:username` - Get user's followers
- `GET /following/:username` - Get users being followed
- `GET /status/:userId` - Check follow status

### Notification Routes (`/api/notifications`)
- `GET /` - Get user notifications
- `PUT /:id/read` - Mark notification as read
- `PUT /read-all` - Mark all notifications as read
- `DELETE /:id` - Delete notification
```