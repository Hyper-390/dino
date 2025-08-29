import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useBlog } from '../context/BlogContext';
import PostForm from '../components/Post/PostForm';
import { ArrowLeft } from 'lucide-react';

const CreatePost = () => {
  const { user, isAuthenticated } = useAuth();
  const { createPost } = useBlog();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = (postData) => {
    const newPost = createPost({
      ...postData,
      author: {
        id: user.id,
        username: user.username,
        profilePicture: user.profilePicture
      }
    });

    if (newPost.isDraft) {
      navigate('/profile/' + user.username);
    } else {
      navigate('/post/' + newPost.id);
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-slate-600 hover:text-blue-600 transition-colors mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
        
        <div className="text-center">
          <h1 className="text-3xl font-bold gradient-text mb-2">Create New Post</h1>
          <p className="text-slate-600">Share your thoughts with the world</p>
        </div>
      </div>

      <PostForm onSubmit={handleSubmit} />
    </div>
  );
};

export default CreatePost;