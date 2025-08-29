import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import { BlogProvider } from './context/BlogContext';
import Navbar from './components/Layout/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import CreatePost from './pages/CreatePost';
import PostDetail from './pages/PostDetail';
import Notifications from './pages/Notifications';
import Following from './pages/Following';
import Followers from './pages/Followers';
import Search from './pages/Search';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <BlogProvider>
          <Router>
            <div className="min-h-screen bg-slate-50">
              <Navbar />
              <main className="container mx-auto px-4 py-8">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/profile/:username" element={<Profile />} />
                  <Route path="/create" element={<CreatePost />} />
                  <Route path="/post/:id" element={<PostDetail />} />
                  <Route path="/notifications" element={<Notifications />} />
                  <Route path="/following" element={<Following />} />
                  <Route path="/followers" element={<Followers />} />
                  <Route path="/search" element={<Search />} />
                </Routes>
              </main>
            </div>
          </Router>
        </BlogProvider>
      </NotificationProvider>
    </AuthProvider>
  );
}

export default App;