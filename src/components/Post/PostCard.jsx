import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, MessageCircle, Eye, Calendar } from 'lucide-react';
import { useBlog } from '../../context/BlogContext';

const PostCard = ({ post }) => {
  const { toggleLike } = useBlog();

  const handleLike = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleLike(post.id);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden group hover-scale">
      <Link to={`/post/${post.id}`}>
        {post.image && (
          <div className="relative overflow-hidden h-48">
            <img 
              src={post.image} 
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
        )}
        
        <div className="p-6">
          <div className="flex items-center space-x-2 mb-3">
            <img 
              src={post.author.profilePicture} 
              alt={post.author.username}
              className="w-8 h-8 rounded-full object-cover"
            />
            <span className="text-sm text-slate-600 font-medium">{post.author.username}</span>
            <span className="text-slate-400">•</span>
            <span className="text-sm text-slate-500 flex items-center space-x-1">
              <Calendar className="w-3 h-3" />
              <span>{formatDate(post.createdAt)}</span>
            </span>
          </div>

          <h3 className="text-xl font-bold text-slate-800 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
            {post.title}
          </h3>
          
          <p className="text-slate-600 mb-4 line-clamp-3 leading-relaxed">
            {post.excerpt}
          </p>

          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map((tag) => (
              <span 
                key={tag} 
                className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-sm hover:bg-blue-100 hover:text-blue-600 transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Link>

      <div className="px-6 pb-4 flex items-center justify-between border-t border-slate-100 pt-4">
        <div className="flex items-center space-x-4">
          <button
            onClick={handleLike}
            className={`flex items-center space-x-2 transition-colors ${
              post.isLiked 
                ? 'text-red-500 hover:text-red-600' 
                : 'text-slate-500 hover:text-red-500'
            }`}
          >
            <Heart className={`w-5 h-5 ${post.isLiked ? 'fill-current' : ''}`} />
            <span className="text-sm font-medium">{post.likesCount}</span>
          </button>
          
          <Link 
            to={`/post/${post.id}`}
            className="flex items-center space-x-2 text-slate-500 hover:text-blue-500 transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            <span className="text-sm font-medium">{post.commentsCount}</span>
          </Link>
        </div>

        <Link 
          to={`/post/${post.id}`}
          className="flex items-center space-x-1 text-slate-500 hover:text-blue-500 transition-colors text-sm"
        >
          <Eye className="w-4 h-4" />
          <span>Read more</span>
        </Link>
      </div>
    </div>
  );
};

export default PostCard;