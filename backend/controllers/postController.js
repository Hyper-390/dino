const Post = require('../models/Post');
const User = require('../models/User');
const Like = require('../models/Like');
const { validationResult } = require('express-validator');

// Get all posts with pagination and search
exports.getAllPosts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || '';
    const tags = req.query.tags ? req.query.tags.split(',') : [];
    const sortBy = req.query.sortBy || 'createdAt';
    const sortOrder = req.query.sortOrder === 'asc' ? 1 : -1;

    // Build query
    let query = { isDraft: false, isPublished: true };

    if (search) {
      query.$text = { $search: search };
    }

    if (tags.length > 0) {
      query.tags = { $in: tags };
    }

    const posts = await Post.find(query)
      .populate('author', 'username profilePicture bio')
      .sort({ [sortBy]: sortOrder })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .lean();

    // Add like status for authenticated user
    if (req.user) {
      for (let post of posts) {
        const like = await Like.findOne({ 
          post: post._id, 
          user: req.user.id 
        });
        post.isLiked = !!like;
      }
    }

    const total = await Post.countDocuments(query);

    res.json({
      success: true,
      posts,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalPosts: total,
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching posts',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Get single post by ID
exports.getPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('author', 'username profilePicture bio followersCount')
      .lean();

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    // Check if user liked the post
    let isLiked = false;
    if (req.user) {
      const like = await Like.findOne({ 
        post: post._id, 
        user: req.user.id 
      });
      isLiked = !!like;
    }

    // Increment view count
    await Post.findByIdAndUpdate(req.params.id, { 
      $inc: { viewsCount: 1 } 
    });

    res.json({
      success: true,
      post: {
        ...post,
        isLiked
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching post',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Create new post
exports.createPost = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const postData = {
      ...req.body,
      author: req.user.id
    };

    // Set published date only if not a draft
    if (!postData.isDraft) {
      postData.publishedAt = new Date();
    }

    const post = await Post.create(postData);
    
    const populatedPost = await Post.findById(post._id)
      .populate('author', 'username profilePicture bio')
      .lean();

    res.status(201).json({
      success: true,
      message: postData.isDraft ? 'Draft saved successfully' : 'Post created successfully',
      post: populatedPost
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating post',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Update post
exports.updatePost = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    // Check ownership
    if (post.author.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this post'
      });
    }

    // Update published date if changing from draft to published
    if (post.isDraft && !req.body.isDraft) {
      req.body.publishedAt = new Date();
    }

    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('author', 'username profilePicture bio');

    res.json({
      success: true,
      message: 'Post updated successfully',
      post: updatedPost
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating post',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Delete post
exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    // Check ownership
    if (post.author.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this post'
      });
    }

    await Post.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Post deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting post',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Get posts by user
exports.getPostsByUser = async (req, res) => {
  try {
    const { username } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const includeDrafts = req.query.drafts === 'true';

    const user = await User.findOne({ username });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    let query = { author: user._id };
    
    // Only include drafts if requested and user owns the profile
    if (!includeDrafts || (req.user && req.user.id !== user._id.toString())) {
      query.isDraft = false;
      query.isPublished = true;
    }

    const posts = await Post.find(query)
      .populate('author', 'username profilePicture bio')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .lean();

    // Add like status for authenticated user
    if (req.user) {
      for (let post of posts) {
        const like = await Like.findOne({ 
          post: post._id, 
          user: req.user.id 
        });
        post.isLiked = !!like;
      }
    }

    const total = await Post.countDocuments(query);

    res.json({
      success: true,
      posts,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalPosts: total
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching user posts',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Toggle like on post
exports.toggleLike = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.user.id;

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    // Check if user already liked the post
    const existingLike = await Like.findOne({ 
      post: postId, 
      user: userId 
    });

    if (existingLike) {
      // Unlike the post
      await Like.findByIdAndDelete(existingLike._id);
      
      res.json({
        success: true,
        message: 'Post unliked',
        isLiked: false,
        likesCount: post.likesCount - 1
      });
    } else {
      // Like the post
      await Like.create({ post: postId, user: userId });

      // Create notification for post author (if not own post)
      if (post.author.toString() !== userId) {
        const Notification = require('../models/Notification');
        const user = await User.findById(userId);
        
        await Notification.createNotification({
          recipient: post.author,
          sender: userId,
          type: 'like',
          message: `${user.username} liked your post "${post.title}"`,
          relatedPost: postId
        });
      }

      res.json({
        success: true,
        message: 'Post liked',
        isLiked: true,
        likesCount: post.likesCount + 1
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error toggling like',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};