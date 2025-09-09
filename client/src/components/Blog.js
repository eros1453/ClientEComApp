import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

function Blog() {
  const { theme } = useTheme();
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState({ title: '', content: '', author: '' });
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // In a real app, this would fetch from your backend
    fetchPosts();
    checkAdminStatus();
  }, []);

  // Check if user is admin
  const checkAdminStatus = async () => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      setIsAdmin(false);
      return;
    }

    try {
      const response = await fetch('/api/admin/settings', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        setIsAdmin(true);
      } else {
        setIsAdmin(false);
        localStorage.removeItem('adminToken');
      }
    } catch (error) {
      setIsAdmin(false);
      localStorage.removeItem('adminToken');
    }
  };

  const fetchPosts = () => {
    // Mock data for now - replace with actual API call
    const mockPosts = [
      {
        id: 1,
        title: "Welcome to Our Blog",
        content: "This is our first blog post. We're excited to share insights, updates, and stories with you.",
        author: "Team",
        date: new Date().toLocaleDateString(),
        excerpt: "Welcome to our new blog where we'll share insights and updates..."
      },
      {
        id: 2,
        title: "Our Journey So Far",
        content: "Looking back at how we started and where we're heading. It's been an incredible journey of growth and learning.",
        author: "CEO",
        date: new Date(Date.now() - 86400000).toLocaleDateString(),
        excerpt: "A reflection on our company's journey and future aspirations..."
      }
    ];
    setPosts(mockPosts);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newPost.title && newPost.content && newPost.author) {
      const post = {
        id: posts.length + 1,
        ...newPost,
        date: new Date().toLocaleDateString(),
        excerpt: newPost.content.substring(0, 100) + '...'
      };
      setPosts([post, ...posts]);
      setNewPost({ title: '', content: '', author: '' });
      setIsFormVisible(false);
    }
  };

  return (
    <div 
      className="min-h-screen bg-gradient-to-br transition-all duration-300"
      style={{ 
        background: `linear-gradient(135deg, ${theme.backgroundColor}, ${theme.primaryColor}15)`,
        color: theme.textColor 
      }}
    >
      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4" style={{ color: theme.textColor }}>Our Blog</h1>
          <p className="text-xl max-w-2xl mx-auto" style={{ color: theme.textColor, opacity: 0.8 }}>
            Stay updated with our latest insights, news, and stories
          </p>
        </div>

        {/* Add New Post Button - Admin Only */}
        {isAdmin && (
          <div className="text-center mb-8">
            <button
              onClick={() => setIsFormVisible(!isFormVisible)}
              className="text-white font-semibold py-3 px-8 rounded-lg transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              style={{ backgroundColor: theme.primaryColor }}
              onMouseEnter={(e) => e.target.style.backgroundColor = theme.secondaryColor}
              onMouseLeave={(e) => e.target.style.backgroundColor = theme.primaryColor}
            >
              {isFormVisible ? 'Cancel' : 'Write New Post'}
            </button>
          </div>
        )}

        {/* Admin Login Prompt */}
        {!isAdmin && (
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-2xl p-8 mb-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-4xl mb-4">🔒</div>
              <h2 className="text-2xl font-bold mb-2" style={{ color: theme.textColor }}>Admin Access Required</h2>
              <p className="mb-6" style={{ color: theme.textColor, opacity: 0.7 }}>Only administrators can create new blog posts to maintain content quality and security.</p>
              <button
                onClick={() => navigate('/admin/login')}
                className="text-white font-semibold py-3 px-6 rounded-lg transition duration-300"
                style={{ backgroundColor: theme.primaryColor }}
              >
                Admin Login
              </button>
            </div>
          </div>
        )}

        {/* New Post Form - Admin Only */}
        {isAdmin && isFormVisible && (
          <div className="max-w-4xl mx-auto mb-12">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold mb-6" style={{ color: theme.textColor }}>Create New Post</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Post Title
                  </label>
                  <input
                    type="text"
                    value={newPost.title}
                    onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                    placeholder="Enter your post title..."
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Author
                  </label>
                  <input
                    type="text"
                    value={newPost.author}
                    onChange={(e) => setNewPost({ ...newPost, author: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                    placeholder="Your name..."
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Content
                  </label>
                  <textarea
                    value={newPost.content}
                    onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                    rows="8"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                    placeholder="Write your post content here..."
                    required
                  />
                </div>

                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300"
                  >
                    Publish Post
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsFormVisible(false)}
                    className="flex-1 bg-gray-400 hover:bg-gray-500 text-white font-semibold py-3 px-6 rounded-lg transition duration-300"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {posts.map((post) => (
            <article key={post.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition duration-300 overflow-hidden">
              <div className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-blue-600 font-medium">{post.date}</span>
                  <span className="text-sm text-gray-500">By {post.author}</span>
                </div>
                
                <h2 className="text-2xl font-bold text-gray-800 mb-4 hover:text-blue-600 transition duration-200">
                  {post.title}
                </h2>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {post.excerpt}
                </p>
                
                <button className="text-blue-600 hover:text-blue-800 font-semibold transition duration-200 inline-flex items-center">
                  Read More 
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </article>
          ))}
        </div>

        {posts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📝</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No posts yet</h3>
            <p className="text-gray-500">Be the first to write a blog post!</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Blog;