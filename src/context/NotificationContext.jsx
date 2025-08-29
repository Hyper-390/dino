import React, { createContext, useContext, useState } from 'react';

const NotificationContext = createContext();

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within NotificationProvider');
  }
  return context;
};

const mockNotifications = [
  {
    id: '1',
    type: 'like',
    message: 'techwriter liked your post "Building Scalable Node.js Applications"',
    user: {
      username: 'techwriter',
      profilePicture: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?w=150&h=150&fit=crop'
    },
    createdAt: new Date('2024-01-15T10:30:00'),
    isRead: false
  },
  {
    id: '2',
    type: 'follow',
    message: 'cssmaster started following you',
    user: {
      username: 'cssmaster',
      profilePicture: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?w=150&h=150&fit=crop'
    },
    createdAt: new Date('2024-01-14T15:20:00'),
    isRead: true
  },
  {
    id: '3',
    type: 'comment',
    message: 'backenddev commented on your post "CSS Grid vs Flexbox"',
    user: {
      username: 'backenddev',
      profilePicture: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?w=150&h=150&fit=crop'
    },
    createdAt: new Date('2024-01-13T09:15:00'),
    isRead: false
  }
];

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState(mockNotifications);

  const markAsRead = (notificationId) => {
    setNotifications(prev => prev.map(notification =>
      notification.id === notificationId
        ? { ...notification, isRead: true }
        : notification
    ));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(notification => ({ ...notification, isRead: true })));
  };

  const addNotification = (notification) => {
    const newNotification = {
      ...notification,
      id: Date.now().toString(),
      createdAt: new Date(),
      isRead: false
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  const getUnreadCount = () => {
    return notifications.filter(notification => !notification.isRead).length;
  };

  const value = {
    notifications,
    markAsRead,
    markAllAsRead,
    addNotification,
    getUnreadCount
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};