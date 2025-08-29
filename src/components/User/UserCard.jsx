import React from 'react';
import { Link } from 'react-router-dom';
import { UserPlus, UserCheck } from 'lucide-react';
import { useBlog } from '../../context/BlogContext';

const UserCard = ({ user, showFollowButton = true }) => {
  const { followUser } = useBlog();

  const handleFollow = (e) => {
    e.preventDefault();
    followUser(user.id);
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden hover-scale">
      <Link to={`/profile/${user.username}`}>
        <div className="p-6">
          <div className="flex items-center space-x-4 mb-4">
            <img 
              src={user.profilePicture} 
              alt={user.username}
              className="w-16 h-16 rounded-full object-cover border-3 border-slate-200"
            />
            <div className="flex-1">
              <h3 className="text-lg font-bold text-slate-800 hover:text-blue-600 transition-colors">
                @{user.username}
              </h3>
              <p className="text-slate-600 text-sm line-clamp-2">
                {user.bio || 'No bio available'}
              </p>
            </div>
          </div>

          <div className="flex justify-between items-center text-sm text-slate-500 mb-4">
            <span><strong className="text-slate-700">{user.postsCount}</strong> Posts</span>
            <span><strong className="text-slate-700">{user.followersCount}</strong> Followers</span>
            <span><strong className="text-slate-700">{user.followingCount}</strong> Following</span>
          </div>
        </div>
      </Link>

      {showFollowButton && (
        <div className="px-6 pb-6">
          <button
            onClick={handleFollow}
            className={`w-full py-2 px-4 rounded-lg font-medium transition-all duration-200 flex items-center justify-center space-x-2 ${
              user.isFollowing
                ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {user.isFollowing ? (
              <>
                <UserCheck className="w-4 h-4" />
                <span>Following</span>
              </>
            ) : (
              <>
                <UserPlus className="w-4 h-4" />
                <span>Follow</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};

export default UserCard;