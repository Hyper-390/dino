const mongoose = require('mongoose');

const likeSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  post: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Post',
    required: true
  }
}, {
  timestamps: true
});

// Prevent duplicate likes
likeSchema.index({ user: 1, post: 1 }, { unique: true });

// Indexes for performance
likeSchema.index({ post: 1 });
likeSchema.index({ user: 1 });

// Update post likes count after save
likeSchema.post('save', async function(doc) {
  try {
    const Post = require('./Post');
    const post = await Post.findById(doc.post);
    if (post) {
      post.likesCount = await mongoose.model('Like').countDocuments({ post: doc.post });
      await post.save();
    }
  } catch (error) {
    console.error('Error updating like count:', error);
  }
});

// Update post likes count after deletion
likeSchema.post('findOneAndDelete', async function(doc) {
  if (doc) {
    try {
      const Post = require('./Post');
      const post = await Post.findById(doc.post);
      if (post) {
        post.likesCount = await mongoose.model('Like').countDocuments({ post: doc.post });
        await post.save();
      }
    } catch (error) {
      console.error('Error updating like count:', error);
    }
  }
});

module.exports = mongoose.model('Like', likeSchema);