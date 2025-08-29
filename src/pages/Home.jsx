import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useBlog } from '../context/BlogContext';
import PostCard from '../components/Post/PostCard';
import UserCard from '../components/User/UserCard';
import Pagination from '../components/Common/Pagination';
import { TrendingUp, Users, BookOpen } from 'lucide-react';

const Home = () => {
  const { isAuthenticated } = useAuth();
  const { getPaginatedPosts, users, currentPage, setCurrentPage, getTotalPages } = useBlog();

  const posts = getPaginatedPosts();
  const totalPages = getTotalPages();
  const suggestedUsers = users.slice(0, 3);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-16">
            <h1 className="text-6xl font-bold gradient-text mb-6 fade-in">
              Welcome to BlogSpace
            </h1>
            <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed fade-in">
              Discover amazing stories, share your thoughts, and connect with writers from around the world.
            </p>
            <div className="flex justify-center space-x-4 fade-in">
              <Link 
                to="/register"
                className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-all duration-200 font-medium text-lg hover-scale"
              >
                Get Started
              </Link>
              <Link 
                to="/login"
                className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-200 font-medium text-lg"
              >
                Sign In
              </Link>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Write & Share</h3>
              <p className="text-slate-600">Create beautiful blog posts and share your knowledge with the world.</p>
            </div>
            
            <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Connect</h3>
              <p className="text-slate-600">Follow your favorite writers and build meaningful connections.</p>
            </div>
            
            <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Discover</h3>
              <p className="text-slate-600">Explore trending topics and discover new perspectives.</p>
            </div>
          </div>

          <div className="text-center">
            <h2 className="text-3xl font-bold text-slate-800 mb-8">Latest Posts</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.slice(0, 3).map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Main Content */}
        <div className="flex-1">
          <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6 mb-8">
            <h1 className="text-2xl font-bold text-slate-800 mb-4">Latest Posts</h1>
            <p className="text-slate-600">Discover the latest stories from our community</p>
          </div>

          <div className="grid gap-6">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>

          <Pagination 
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>

        {/* Sidebar */}
        <div className="lg:w-80">
          <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6 mb-6">
            <h2 className="text-lg font-bold text-slate-800 mb-4">Suggested Users</h2>
            <div className="space-y-4">
              {suggestedUsers.map((user) => (
                <UserCard key={user.id} user={user} showFollowButton={true} />
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-emerald-50 rounded-xl p-6">
            <h2 className="text-lg font-bold text-slate-800 mb-3">Start Writing</h2>
            <p className="text-slate-600 mb-4 text-sm">
              Share your thoughts and connect with readers worldwide.
            </p>
            <Link 
              to="/create"
              className="block w-full bg-blue-600 text-white text-center py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Create New Post
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;