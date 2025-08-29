const mongoose = require('mongoose');

const followSchema = new mongoose.Schema({
  follower: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  following: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

// Prevent users from following themselves
followSchema.pre('save', function(next) {
  if (this.follower.equals(this.following)) {
    const error = new Error('Users cannot follow themselves');
    error.status = 400;
    return next(error);
  }
  next();
});

// Composite unique index to prevent duplicate follows
followSchema.index({ follower: 1, following: 1 }, { unique: true });

// Indexes for performance
followSchema.index({ follower: 1 });
followSchema.index({ following: 1 });
followSchema.index({ createdAt: -1 });

// Update follower counts after save
followSchema.post('save', async function(doc) {
  try {
    const User = require('./User');
    const [follower, following] = await Promise.all([
      User.findById(doc.follower),
      User.findById(doc.following)
    ]);
    
    if (follower) await follower.updateFollowerCount();
    if (following) await following.updateFollowerCount();
  } catch (error) {
    console.error('Error updating follower counts:', error);
  }
});

// Update follower counts after deletion
followSchema.post('findOneAndDelete', async function(doc) {
  if (doc) {
    try {
      const User = require('./User');
      const [follower, following] = await Promise.all([
        User.findById(doc.follower),
        User.findById(doc.following)
      ]);
      
      if (follower) await follower.updateFollowerCount();
      if (following) await following.updateFollowerCount();
    } catch (error) {
      console.error('Error updating follower counts:', error);
    }
  }
});

module.exports = mongoose.model('Follow', followSchema);