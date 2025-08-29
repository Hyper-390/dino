import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useBlog } from '../context/BlogContext';
import PostCard from '../components/Post/PostCard';
import { Edit, MapPin, Calendar, Users, BookOpen, Settings } from 'lucide-react';

const Profile = () => {
  const { username } = useParams();
  const { user: currentUser, updateProfile } = useAuth();
  const { getUserByUsername, getPostsByUser, followUser } = useBlog();
  const [activeTab, setActiveTab] = useState('posts');
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    bio: '',
    location: '',
    website: ''
  });

  const profileUser = getUserByUsername(username) || currentUser;
  const userPosts = getPostsByUser(username);
  const isOwnProfile = currentUser?.username === username;

  React.useEffect(() => {
    if (profileUser) {
      setEditData({
        bio: profileUser.bio || '',
        location: profileUser.location || '',
        website: profileUser.website || ''
      });
    }
  }, [profileUser]);

  const handleFollow = () => {
    followUser(profileUser.id);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    updateProfile(editData);
    setIsEditing(false);
  };

  if (!profileUser) {
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">User not found</h2>
        <Link to="/" className="text-blue-600 hover:text-blue-700">
          Return to home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Profile Header */}
      <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden mb-8">
        <div className="h-32 bg-gradient-to-r from-blue-500 to-emerald-500"></div>
        <div className="p-6 -mt-16">
          <div className="flex flex-col sm:flex-row items-start sm:items-end space-y-4 sm:space-y-0 sm:space-x-6">
            <img 
              src={profileUser.profilePicture}
              alt={profileUser.username}
              className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
            />
            
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-slate-800">@{profileUser.username}</h1>
                  <p className="text-slate-600 mt-1">{profileUser.bio || 'No bio available'}</p>
                </div>
                
                <div className="mt-4 sm:mt-0">
                  {isOwnProfile ? (
                    <button
                      onClick={() => setIsEditing(!isEditing)}
                      className="flex items-center space-x-2 bg-slate-100 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-200 transition-colors font-medium"
                    >
                      {isEditing ? <Settings className="w-4 h-4" /> : <Edit className="w-4 h-4" />}
                      <span>{isEditing ? 'Cancel' : 'Edit Profile'}</span>
                    </button>
                  ) : (
                    <button
                      onClick={handleFollow}
                      className={`flex items-center space-x-2 px-6 py-2 rounded-lg font-medium transition-colors ${
                        profileUser.isFollowing
                          ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          : 'bg-blue-600 text-white hover:bg-blue-700'
                      }`}
                    >
                      <Users className="w-4 h-4" />
                      <span>{profileUser.isFollowing ? 'Following' : 'Follow'}</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="flex space-x-6 mt-4 text-sm">
                <span><strong className="text-slate-700">{profileUser.postsCount || userPosts.length}</strong> Posts</span>
                <Link 
                  to={`/followers`}
                  className="hover:text-blue-600 transition-colors"
                >
                  <strong className="text-slate-700">{profileUser.followersCount}</strong> Followers
                </Link>
                <Link 
                  to={`/following`}
                  className="hover:text-blue-600 transition-colors"
                >
                  <strong className="text-slate-700">{profileUser.followingCount}</strong> Following
                </Link>
              </div>
            </div>
          </div>
        </div>

        {isEditing && (
          <div className="border-t border-slate-200 p-6">
            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Bio</label>
                <textarea
                  value={editData.bio}
                  onChange={(e) => setEditData(prev => ({ ...prev, bio: e.target.value }))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  rows={3}
                  placeholder="Tell us about yourself..."
                />
              </div>
              <div className="flex space-x-4">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="bg-slate-100 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-200 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Profile Tabs */}
      <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
        <div className="border-b border-slate-200">
          <nav className="flex">
            <button
              onClick={() => setActiveTab('posts')}
              className={`flex-1 px-6 py-4 font-medium transition-colors ${
                activeTab === 'posts'
                  ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600'
                  : 'text-slate-600 hover:text-blue-600'
              }`}
            >
              <div className="flex items-center justify-center space-x-2">
                <BookOpen className="w-4 h-4" />
                <span>Posts</span>
              </div>
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'posts' && (
            <div>
              {userPosts.length > 0 ? (
                <div className="grid gap-6">
                  {userPosts.map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <BookOpen className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-slate-600 mb-2">
                    {isOwnProfile ? "You haven't posted anything yet" : `${profileUser.username} hasn't posted anything yet`}
                  </h3>
                  {isOwnProfile && (
                    <Link 
                      to="/create"
                      className="inline-flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                      <span>Create your first post</span>
                    </Link>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;