import React, { useState } from 'react';
import { Save, Eye, Upload } from 'lucide-react';

const PostForm = ({ onSubmit, initialData = null, submitLabel = 'Publish Post' }) => {
  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    content: initialData?.content || '',
    excerpt: initialData?.excerpt || '',
    tags: initialData?.tags?.join(', ') || '',
    image: initialData?.image || '',
    isDraft: initialData?.isDraft || false
  });

  const [isPreviewMode, setIsPreviewMode] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const postData = {
      ...formData,
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
    };
    onSubmit(postData);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
      <div className="flex border-b border-slate-200">
        <button
          type="button"
          onClick={() => setIsPreviewMode(false)}
          className={`flex-1 px-6 py-3 font-medium transition-colors ${
            !isPreviewMode 
              ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' 
              : 'text-slate-600 hover:text-blue-600'
          }`}
        >
          Edit
        </button>
        <button
          type="button"
          onClick={() => setIsPreviewMode(true)}
          className={`flex-1 px-6 py-3 font-medium transition-colors ${
            isPreviewMode 
              ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' 
              : 'text-slate-600 hover:text-blue-600'
          }`}
        >
          Preview
        </button>
      </div>

      <div className="p-6">
        {!isPreviewMode ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Title
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                placeholder="Enter an engaging title..."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Excerpt
              </label>
              <input
                type="text"
                name="excerpt"
                value={formData.excerpt}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                placeholder="Brief description of your post..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Featured Image URL
              </label>
              <div className="relative">
                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors pl-10"
                  placeholder="https://images.pexels.com/..."
                />
                <Upload className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Content
              </label>
              <textarea
                name="content"
                value={formData.content}
                onChange={handleChange}
                rows={12}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
                placeholder="Write your blog post content here..."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Tags
              </label>
              <input
                type="text"
                name="tags"
                value={formData.tags}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                placeholder="React, JavaScript, Web Development (comma-separated)"
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  name="isDraft"
                  checked={formData.isDraft}
                  onChange={handleChange}
                  className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-slate-600">Save as draft</span>
              </label>

              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center space-x-2"
              >
                <Save className="w-4 h-4" />
                <span>{submitLabel}</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="prose prose-slate max-w-none">
            {formData.image && (
              <img 
                src={formData.image} 
                alt={formData.title}
                className="w-full h-64 object-cover rounded-lg mb-6"
              />
            )}
            
            <h1 className="text-3xl font-bold text-slate-800 mb-4">
              {formData.title || 'Post Title'}
            </h1>
            
            {formData.excerpt && (
              <p className="text-lg text-slate-600 mb-6 italic border-l-4 border-blue-500 pl-4">
                {formData.excerpt}
              </p>
            )}
            
            <div className="whitespace-pre-wrap text-slate-700 leading-relaxed mb-6">
              {formData.content || 'Your post content will appear here...'}
            </div>
            
            {formData.tags && (
              <div className="flex flex-wrap gap-2">
                {formData.tags.split(',').map((tag, index) => (
                  <span 
                    key={index}
                    className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm"
                  >
                    {tag.trim()}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PostForm;