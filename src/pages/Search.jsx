import React, { useState } from 'react';
import { useBlog } from '../context/BlogContext';
import PostCard from '../components/Post/PostCard';
import UserCard from '../components/User/UserCard';
import { Search as SearchIcon, FileText, Users } from 'lucide-react';

const Search = () => {
  const { posts, users, searchQuery, setSearchQuery } = useBlog();
  const [activeTab, setActiveTab] = useState('posts');
  const [localQuery, setLocalQuery] = useState(searchQuery);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchQuery(localQuery);
  };

  const filteredPosts = posts.filter(post => 
    localQuery && (
      post.title.toLowerCase().includes(localQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(localQuery.toLowerCase()) ||
      post.tags.some(tag => tag.toLowerCase().includes(localQuery.toLowerCase()))
    )
  );

  const filteredUsers = users.filter(user =>
    localQuery && (
      user.username.toLowerCase().includes(localQuery.toLowerCase()) ||
      (user.bio && user.bio.toLowerCase().includes(localQuery.toLowerCase()))
    )
  );

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6 mb-8">
        <h1 className="text-2xl font-bold gradient-text mb-6">Search</h1>
        
        <form onSubmit={handleSearch} className="mb-6">
          <div className="relative">
            <input
              type="text"
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              className="w-full px-4 py-3 pl-12 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-lg"
              placeholder="Search posts, users, or tags..."
            />
            <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <button
              type="submit"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Search
            </button>
          </div>
        </form>

        {localQuery && (
          <div className="flex border-b border-slate-200">
            <button
              onClick={() => setActiveTab('posts')}
              className={`flex items-center space-x-2 px-4 py-3 font-medium transition-colors ${
                activeTab === 'posts'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-slate-600 hover:text-blue-600'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Posts ({filteredPosts.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`flex items-center space-x-2 px-4 py-3 font-medium transition-colors ${
                activeTab === 'users'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-slate-600 hover:text-blue-600'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Users ({filteredUsers.length})</span>
            </button>
          </div>
        )}
      </div>

      {localQuery && (
        <div>
          {activeTab === 'posts' && (
            <div>
              {filteredPosts.length > 0 ? (
                <div className="grid gap-6">
                  {filteredPosts.map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-white rounded-xl shadow-lg border border-slate-200">
                  <FileText className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-slate-600 mb-2">No posts found</h3>
                  <p className="text-slate-500">Try searching with different keywords.</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'users' && (
            <div>
              {filteredUsers.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-6">
                  {filteredUsers.map((user) => (
                    <UserCard key={user.id} user={user} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-white rounded-xl shadow-lg border border-slate-200">
                  <Users className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-slate-600 mb-2">No users found</h3>
                  <p className="text-slate-500">Try searching with different keywords.</p>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {!localQuery && (
        <div className="text-center py-16 bg-white rounded-xl shadow-lg border border-slate-200">
          <SearchIcon className="w-16 h-16 text-slate-400 mx-auto mb-4" />
          <h2 className="text-xl font-medium text-slate-600 mb-2">Start searching</h2>
          <p className="text-slate-500">Enter keywords to find posts, users, or tags</p>
        </div>
      )}
    </div>
  );
};

export default Search;