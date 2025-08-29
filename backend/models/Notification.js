const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  recipient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  sender: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['like', 'comment', 'follow', 'mention'],
    required: true
  },
  message: {
    type: String,
    required: true,
    maxlength: [500, 'Message cannot exceed 500 characters']
  },
  relatedPost: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Post'
  },
  relatedComment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Comment'
  },
  isRead: {
    type: Boolean,
    default: false
  },
  readAt: {
    type: Date
  }
}, {
  timestamps: true
});

// Indexes for performance
notificationSchema.index({ recipient: 1, createdAt: -1 });
notificationSchema.index({ isRead: 1, recipient: 1 });
notificationSchema.index({ sender: 1 });
notificationSchema.index({ type: 1 });

// Mark as read method
notificationSchema.methods.markAsRead = function() {
  this.isRead = true;
  this.readAt = new Date();
  return this.save();
};

// Static method to create notification
notificationSchema.statics.createNotification = async function(data) {
  try {
    // Prevent self-notifications
    if (data.recipient.equals(data.sender)) {
      return null;
    }

    // Check if similar notification exists (prevent spam)
    const existingNotification = await this.findOne({
      recipient: data.recipient,
      sender: data.sender,
      type: data.type,
      relatedPost: data.relatedPost,
      createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) } // within 24 hours
    });

    if (existingNotification) {
      return existingNotification;
    }

    return await this.create(data);
  } catch (error) {
    console.error('Error creating notification:', error);
    return null;
  }
};

// Auto-delete old notifications (older than 30 days)
notificationSchema.index({ createdAt: 1 }, { 
  expireAfterSeconds: 30 * 24 * 60 * 60 // 30 days
});

module.exports = mongoose.model('Notification', notificationSchema);