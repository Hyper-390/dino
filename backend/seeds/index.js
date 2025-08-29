const mongoose = require('mongoose');
const User = require('../models/User');
const Post = require('../models/Post');
const Comment = require('../models/Comment');
const Follow = require('../models/Follow');
const Like = require('../models/Like');
const Notification = require('../models/Notification');
require('dotenv').config();

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    console.log('Clearing existing data...');
    await Promise.all([
      User.deleteMany({}),
      Post.deleteMany({}),
      Comment.deleteMany({}),
      Follow.deleteMany({}),
      Like.deleteMany({}),
      Notification.deleteMany({})
    ]);

    // Create users
    console.log('Creating users...');
    const users = await User.create([
      {
        username: 'techwriter',
        email: 'tech@example.com',
        password: 'Password123!',
        bio: 'Passionate about frontend technologies and writing clean code.',
        profilePicture: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?w=150&h=150&fit=crop',
        isVerified: true
      },
      {
        username: 'backenddev',
        email: 'backend@example.com',
        password: 'Password123!',
        bio: 'Building scalable systems with Node.js and cloud technologies.',
        profilePicture: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?w=150&h=150&fit=crop',
        isVerified: true
      },
      {
        username: 'cssmaster',
        email: 'css@example.com',
        password: 'Password123!',
        bio: 'CSS enthusiast and UI/UX designer creating beautiful web experiences.',
        profilePicture: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?w=150&h=150&fit=crop'
      },
      {
        username: 'fullstackdev',
        email: 'fullstack@example.com',
        password: 'Password123!',
        bio: 'Full-stack developer with expertise in React, Node.js, and MongoDB.',
        profilePicture: 'https://images.pexels.com/photos/1040881/pexels-photo-1040881.jpeg?w=150&h=150&fit=crop'
      }
    ]);

    // Create posts
    console.log('Creating posts...');
    const posts = await Post.create([
      {
        title: 'Getting Started with React Hooks',
        content: 'React Hooks have revolutionized how we write React components. In this comprehensive guide, we\'ll explore the most commonly used hooks and how they can simplify your code.\n\nHooks allow you to use state and other React features without writing a class. They were introduced in React 16.8 and have become the standard way to write React components.\n\nThe most basic hook is useState, which lets you add state to functional components...',
        excerpt: 'Learn the fundamentals of React Hooks and how they can improve your development workflow.',
        author: users[0]._id,
        tags: ['React', 'Hooks', 'JavaScript'],
        featuredImage: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?w=800&h=400&fit=crop'
      },
      {
        title: 'Building Scalable Node.js Applications',
        content: 'Scalability is crucial when building modern web applications. This post covers best practices for structuring Node.js applications that can handle growth.\n\nWhen building Node.js applications, it\'s important to consider architecture from the beginning. A well-structured application can save countless hours of refactoring later.\n\nHere are the key principles for scalable Node.js applications...',
        excerpt: 'Discover architectural patterns and best practices for building Node.js applications that scale.',
        author: users[1]._id,
        tags: ['Node.js', 'Backend', 'Architecture'],
        featuredImage: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?w=800&h=400&fit=crop'
      },
      {
        title: 'CSS Grid vs Flexbox: When to Use What',
        content: 'CSS Grid and Flexbox are both powerful layout systems, but they excel in different scenarios. Understanding when to use each can significantly improve your layouts.\n\nFlexbox is perfect for one-dimensional layouts, while CSS Grid excels at two-dimensional layouts. Let\'s explore when to use each...',
        excerpt: 'Compare CSS Grid and Flexbox to choose the right layout system for your projects.',
        author: users[2]._id,
        tags: ['CSS', 'Layout', 'Frontend'],
        featuredImage: 'https://images.pexels.com/photos/1181304/pexels-photo-1181304.jpeg?w=800&h=400&fit=crop'
      },
      {
        title: 'MongoDB Best Practices for Production',
        content: 'Running MongoDB in production requires careful planning and optimization. This guide covers essential best practices for performance, security, and reliability.',
        excerpt: 'Essential MongoDB optimization techniques for production environments.',
        author: users[3]._id,
        tags: ['MongoDB', 'Database', 'Production'],
        featuredImage: 'https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?w=800&h=400&fit=crop'
      }
    ]);

    // Create follow relationships
    console.log('Creating follow relationships...');
    await Follow.create([
      { follower: users[0]._id, following: users[1]._id },
      { follower: users[0]._id, following: users[2]._id },
      { follower: users[1]._id, following: users[0]._id },
      { follower: users[1]._id, following: users[3]._id },
      { follower: users[2]._id, following: users[1]._id },
      { follower: users[3]._id, following: users[0]._id }
    ]);

    // Create likes
    console.log('Creating likes...');
    await Like.create([
      { user: users[0]._id, post: posts[1]._id },
      { user: users[1]._id, post: posts[0]._id },
      { user: users[1]._id, post: posts[2]._id },
      { user: users[2]._id, post: posts[0]._id },
      { user: users[3]._id, post: posts[1]._id }
    ]);

    // Create comments
    console.log('Creating comments...');
    const comments = await Comment.create([
      {
        content: 'Great explanation! This really helped me understand hooks better.',
        author: users[1]._id,
        post: posts[0]._id
      },
      {
        content: 'I\'ve been using these patterns in my projects. Very effective!',
        author: users[2]._id,
        post: posts[1]._id
      },
      {
        content: 'CSS Grid has changed how I approach layouts. Thanks for the comparison!',
        author: users[0]._id,
        post: posts[2]._id
      }
    ]);

    // Create sample notifications
    console.log('Creating notifications...');
    await Notification.create([
      {
        recipient: users[0]._id,
        sender: users[1]._id,
        type: 'like',
        message: `${users[1].username} liked your post "${posts[0].title}"`,
        relatedPost: posts[0]._id
      },
      {
        recipient: users[1]._id,
        sender: users[0]._id,
        type: 'follow',
        message: `${users[0].username} started following you`
      },
      {
        recipient: users[2]._id,
        sender: users[0]._id,
        type: 'comment',
        message: `${users[0].username} commented on your post "${posts[2].title}"`,
        relatedPost: posts[2]._id,
        relatedComment: comments[2]._id
      }
    ]);

    // Update user counts
    console.log('Updating user counts...');
    for (const user of users) {
      await user.updateFollowerCount();
      await user.updatePostsCount();
    }

    console.log('✅ Database seeded successfully!');
    console.log(`Created ${users.length} users, ${posts.length} posts, ${comments.length} comments`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run if called directly
if (require.main === module) {
  seedData();
}

module.exports = { seedData };