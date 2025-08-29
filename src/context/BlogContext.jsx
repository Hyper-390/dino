import React, { createContext, useContext, useState, useEffect } from 'react';

const BlogContext = createContext();

export const useBlog = () => {
  const context = useContext(BlogContext);
  if (!context) {
    throw new Error('useBlog must be used within BlogProvider');
  }
  return context;
};

const mockPosts = [
  {
    id: '1',
    title: 'Getting Started with React Hooks',
    content: 'React Hooks have revolutionized how we write React components. In this comprehensive guide, we\'ll explore the most commonly used hooks and how they can simplify your code...',
    excerpt: 'Learn the fundamentals of React Hooks and how they can improve your development workflow.',
    tags: ['React', 'Hooks', 'JavaScript'],
    image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?w=800&h=400&fit=crop',
    author: {
      id: '1',
      username: 'techwriter',
      profilePicture: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?w=150&h=150&fit=crop'
    },
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
    likesCount: 24,
    commentsCount: 8,
    isLiked: false,
    isDraft: false
  },
  {
    id: '2',
    title: 'Building Scalable Node.js Applications',
    content: 'Scalability is crucial when building modern web applications. This post covers best practices for structuring Node.js applications that can handle growth...',
    excerpt: 'Discover architectural patterns and best practices for building Node.js applications that scale.',
    tags: ['Node.js', 'Backend', 'Architecture'],
    image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?w=800&h=400&fit=crop',
    author: {
      id: '2',
      username: 'backenddev',
      profilePicture: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?w=150&h=150&fit=crop'
    },
    createdAt: new Date('2024-01-12'),
    updatedAt: new Date('2024-01-12'),
    likesCount: 31,
    commentsCount: 12,
    isLiked: true,
    isDraft: false
  },
  {
    id: '3',
    title: 'CSS Grid vs Flexbox: When to Use What',
    content: 'CSS Grid and Flexbox are both powerful layout systems, but they excel in different scenarios. Understanding when to use each can significantly improve your layouts...',
    excerpt: 'Compare CSS Grid and Flexbox to choose the right layout system for your projects.',
    tags: ['CSS', 'Layout', 'Frontend'],
    image: 'https://images.pexels.com/photos/1181304/pexels-photo-1181304.jpeg?w=800&h=400&fit=crop',
    author: {
      id: '3',
      username: 'cssmaster',
      profilePicture: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?w=150&h=150&fit=crop'
    },
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
    likesCount: 18,
    commentsCount: 5,
    isLiked: false,
    isDraft: false
  }
];

const mockUsers = [
  {
    id: '1',
    username: 'techwriter',
    email: 'tech@example.com',
    bio: 'Passionate about frontend technologies and writing clean code.',
    profilePicture: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?w=150&h=150&fit=crop',
    followersCount: 124,
    followingCount: 89,
    postsCount: 15,
    isFollowing: false
  },
  {
    id: '2',
    username: 'backenddev',
    email: 'backend@example.com',
    bio: 'Building scalable systems with Node.js and cloud technologies.',
    profilePicture: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?w=150&h=150&fit=crop',
    followersCount: 89,
    followingCount: 67,
    postsCount: 22,
    isFollowing: true
  },
  {
    id: '3',
    username: 'cssmaster',
    email: 'css@example.com',
    bio: 'CSS enthusiast and UI/UX designer creating beautiful web experiences.',
    profilePicture: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?w=150&h=150&fit=crop',
    followersCount: 156,
    followingCount: 92,
    postsCount: 18,
    isFollowing: false
  }
];

export const BlogProvider = ({ children }) => {
  const [posts, setPosts] = useState(mockPosts);
  const [users, setUsers] = useState(mockUsers);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  const createPost = (postData) => {
    const newPost = {
      ...postData,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
      likesCount: 0,
      commentsCount: 0,
      isLiked: false
    };
    setPosts(prev => [newPost, ...prev]);
    return newPost;
  };

  const updatePost = (postId, updates) => {
    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? { ...post, ...updates, updatedAt: new Date() }
        : post
    ));
  };

  const deletePost = (postId) => {
    setPosts(prev => prev.filter(post => post.id !== postId));
  };

  const toggleLike = (postId) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          isLiked: !post.isLiked,
          likesCount: post.isLiked ? post.likesCount - 1 : post.likesCount + 1
        };
      }
      return post;
    }));
  };

  const followUser = (userId) => {
    setUsers(prev => prev.map(user => 
      user.id === userId 
        ? { 
            ...user, 
            isFollowing: !user.isFollowing,
            followersCount: user.isFollowing ? user.followersCount - 1 : user.followersCount + 1
          }
        : user
    ));
  };

  const getFilteredPosts = () => {
    let filtered = posts;
    
    if (searchQuery) {
      filtered = filtered.filter(post => 
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }
    
    return filtered;
  };

  const getPaginatedPosts = () => {
    const filtered = getFilteredPosts();
    const startIndex = (currentPage - 1) * postsPerPage;
    return filtered.slice(startIndex, startIndex + postsPerPage);
  };

  const getTotalPages = () => {
    return Math.ceil(getFilteredPosts().length / postsPerPage);
  };

  const value = {
    posts,
    users,
    searchQuery,
    setSearchQuery,
    currentPage,
    setCurrentPage,
    createPost,
    updatePost,
    deletePost,
    toggleLike,
    followUser,
    getPaginatedPosts,
    getTotalPages,
    getPostById: (id) => posts.find(post => post.id === id),
    getUserByUsername: (username) => users.find(user => user.username === username),
    getPostsByUser: (username) => posts.filter(post => post.author.username === username)
  };

  return (
    <BlogContext.Provider value={value}>
      {children}
    </BlogContext.Provider>
  );
};