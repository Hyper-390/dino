const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  content: {
    type: String,
    required: [true, 'Comment content is required'],
    trim: true,
    minlength: [1, 'Comment cannot be empty'],
    maxlength: [1000, 'Comment cannot exceed 1000 characters']
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  post: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Post',
    required: true
  },
  parentComment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Comment',
    default: null
  },
  isEdited: {
    type: Boolean,
    default: false
  },
  editedAt: {
    type: Date
  },
  likesCount: {
    type: Number,
    default: 0
  },
  repliesCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for performance
commentSchema.index({ post: 1, createdAt: -1 });
commentSchema.index({ author: 1 });
commentSchema.index({ parentComment: 1 });

// Virtual populate for replies
commentSchema.virtual('replies', {
  ref: 'Comment',
  localField: '_id',
  foreignField: 'parentComment'
});

// Update post comment count after save
commentSchema.post('save', async function(doc) {
  try {
    const Post = require('./Post');
    const post = await Post.findById(doc.post);
    if (post) {
      post.commentsCount = await mongoose.model('Comment').countDocuments({ 
        post: doc.post,
        parentComment: null 
      });
      await post.save();
    }

    // Update parent comment replies count
    if (doc.parentComment) {
      const parentComment = await mongoose.model('Comment').findById(doc.parentComment);
      if (parentComment) {
        parentComment.repliesCount = await mongoose.model('Comment').countDocuments({
          parentComment: doc.parentComment
        });
        await parentComment.save();
      }
    }
  } catch (error) {
    console.error('Error updating comment counts:', error);
  }
});

// Update counts after deletion
commentSchema.post('findOneAndDelete', async function(doc) {
  if (doc) {
    try {
      const Post = require('./Post');
      const post = await Post.findById(doc.post);
      if (post) {
        post.commentsCount = await mongoose.model('Comment').countDocuments({ 
          post: doc.post,
          parentComment: null 
        });
        await post.save();
      }

      // Update parent comment replies count
      if (doc.parentComment) {
        const parentComment = await mongoose.model('Comment').findById(doc.parentComment);
        if (parentComment) {
          parentComment.repliesCount = await mongoose.model('Comment').countDocuments({
            parentComment: doc.parentComment
          });
          await parentComment.save();
        }
      }
    } catch (error) {
      console.error('Error updating comment counts:', error);
    }
  }
});

module.exports = mongoose.model('Comment', commentSchema);