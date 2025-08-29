import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useBlog } from '../context/BlogContext';
import { Heart, MessageCircle, Calendar, ArrowLeft, Edit, Trash, Send } from 'lucide-react';

const PostDetail = () => {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const { getPostById, toggleLike, deletePost } = useBlog();
  const navigate = useNavigate();
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([
    {
      id: '1',
      content: 'Great post! Really helpful insights.',
      author: {
        username: 'reader1',
        profilePicture: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?w=150&h=150&fit=crop'
      },
      createdAt: new Date('2024-01-14T10:30:00'),
      replies: []
    },
    {
      id: '2',
      content: 'I had a similar experience. Thanks for sharing!',
      author: {
        username: 'reader2',
        profilePicture: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?w=150&h=150&fit=crop'
      },
      createdAt: new Date('2024-01-13T15:20:00'),
      replies: []
    }
  ]);

  const post = getPostById(id);

  const handleLike = () => {
    toggleLike(post.id);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      deletePost(post.id);
      navigate('/');
    }
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    const newComment = {
      id: Date.now().toString(),
      content: comment,
      author: {
        username: user.username,
        profilePicture: user.profilePicture
      },
      createdAt: new Date(),
      replies: []
    };

    setComments(prev => [newComment, ...prev]);
    setComment('');
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (!post) {
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Post not found</h2>
        <Link to="/" className="text-blue-600 hover:text-blue-700">
          Return to home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-slate-600 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
      </div>

      <article className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden mb-8">
        {post.image && (
          <div className="h-64 md:h-80 overflow-hidden">
            <img 
              src={post.image} 
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="p-8">
          <header className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <Link 
                to={`/profile/${post.author.username}`}
                className="flex items-center space-x-3 hover:opacity-80 transition-opacity"
              >
                <img 
                  src={post.author.profilePicture} 
                  alt={post.author.username}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-medium text-slate-800">@{post.author.username}</p>
                  <div className="flex items-center space-x-1 text-sm text-slate-500">
                    <Calendar className="w-3 h-3" />
                    <span>{formatDate(post.createdAt)}</span>
                  </div>
                </div>
              </Link>

              {isAuthenticated && user?.username === post.author.username && (
                <div className="flex space-x-2">
                  <button
                    onClick={() => navigate(`/edit/${post.id}`)}
                    className="p-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleDelete}
                    className="p-2 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            <h1 className="text-4xl font-bold text-slate-800 mb-4 leading-tight">
              {post.title}
            </h1>

            {post.excerpt && (
              <p className="text-xl text-slate-600 leading-relaxed border-l-4 border-blue-500 pl-6 italic">
                {post.excerpt}
              </p>
            )}
          </header>

          <div className="prose prose-slate prose-lg max-w-none mb-8">
            <div className="whitespace-pre-wrap leading-relaxed">
              {post.content}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {post.tags.map((tag) => (
              <span 
                key={tag}
                className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-sm hover:bg-blue-100 hover:text-blue-600 transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-slate-200 pt-6">
            <div className="flex items-center space-x-6">
              <button
                onClick={handleLike}
                className={`flex items-center space-x-2 transition-colors ${
                  post.isLiked 
                    ? 'text-red-500 hover:text-red-600' 
                    : 'text-slate-500 hover:text-red-500'
                }`}
              >
                <Heart className={`w-6 h-6 ${post.isLiked ? 'fill-current' : ''}`} />
                <span className="font-medium">{post.likesCount}</span>
              </button>
              
              <div className="flex items-center space-x-2 text-slate-500">
                <MessageCircle className="w-6 h-6" />
                <span className="font-medium">{comments.length}</span>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Comments Section */}
      <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">
          Comments ({comments.length})
        </h2>

        {isAuthenticated && (
          <form onSubmit={handleCommentSubmit} className="mb-8">
            <div className="flex space-x-4">
              <img 
                src={user.profilePicture} 
                alt={user.username}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex-1">
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                  rows={3}
                  placeholder="Write a comment..."
                />
                <div className="flex justify-end mt-2">
                  <button
                    type="submit"
                    disabled={!comment.trim()}
                    className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-4 h-4" />
                    <span>Comment</span>
                  </button>
                </div>
              </div>
            </div>
          </form>
        )}

        <div className="space-y-6">
          {comments.map((comment) => (
            <div key={comment.id} className="flex space-x-4">
              <img 
                src={comment.author.profilePicture} 
                alt={comment.author.username}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex-1">
                <div className="bg-slate-50 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Link 
                      to={`/profile/${comment.author.username}`}
                      className="font-medium text-slate-800 hover:text-blue-600 transition-colors"
                    >
                      @{comment.author.username}
                    </Link>
                    <span className="text-sm text-slate-500">
                      {formatDate(comment.createdAt)}
                    </span>
                  </div>
                  <p className="text-slate-700">{comment.content}</p>
                </div>
              </div>
            </div>
          ))}

          {comments.length === 0 && (
            <div className="text-center py-8">
              <MessageCircle className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <p className="text-slate-600">No comments yet. Be the first to comment!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PostDetail;