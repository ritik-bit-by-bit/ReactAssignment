import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addBlog, genId } from '../store/blogsSlice';
import Navbar from '../components/Navbar';
import toast from 'react-hot-toast';

export default function CreateBlog() {
  const [form, setForm] = useState({
    title: '',
    content: '',
    tags: '',
    excerpt: '',
    coverImage: '',
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) {
      toast.error('Title and content are required');
      return;
    }
    setLoading(true);
    const newBlog = {
      id: genId(),
      title: form.title.trim(),
      content: form.content.trim(),
      excerpt:
        form.excerpt.trim() ||
        form.content.substring(0, 200) + (form.content.length > 200 ? '…' : ''),
      tags: form.tags
        ? form.tags.split(',').map((t) => t.trim()).filter(Boolean)
        : [],
      coverImage: form.coverImage.trim(),
      author: { id: user.id, name: user.name, profilePic: user.profilePic },
      likes: [],
      comments: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    dispatch(addBlog(newBlog));
    toast.success('Blog published! 🎉');
    setLoading(false);
    navigate('/');
  };

  return (
    <div className="app-layout">
      <Navbar />
      <main className="main-content">
        <div className="content-wrapper narrow">
          <div className="page-header">
            <h1>Create New Blog</h1>
            <p>Share your insights with the Nagarro community</p>
          </div>

          <div className="form-card">
            <form onSubmit={handleSubmit} className="blog-form">
              <div className="form-group">
                <label htmlFor="title">Title *</label>
                <input
                  id="title"
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="An engaging blog title…"
                  maxLength={200}
                  required
                />
                <span className="char-count">{form.title.length}/200</span>
              </div>

              <div className="form-group">
                <label htmlFor="coverImage">
                  Cover Image URL{' '}
                  <span className="optional">(optional)</span>
                </label>
                <input
                  id="coverImage"
                  type="url"
                  name="coverImage"
                  value={form.coverImage}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div className="form-group">
                <label htmlFor="tags">
                  Tags <span className="optional">(comma-separated)</span>
                </label>
                <input
                  id="tags"
                  type="text"
                  name="tags"
                  value={form.tags}
                  onChange={handleChange}
                  placeholder="React, DevOps, JavaScript…"
                />
              </div>

              <div className="form-group">
                <label htmlFor="excerpt">
                  Excerpt <span className="optional">(short summary)</span>
                </label>
                <input
                  id="excerpt"
                  type="text"
                  name="excerpt"
                  value={form.excerpt}
                  onChange={handleChange}
                  placeholder="A brief summary of your blog…"
                  maxLength={300}
                />
                <span className="char-count">{form.excerpt.length}/300</span>
              </div>

              <div className="form-group">
                <label htmlFor="content">Content *</label>
                <textarea
                  id="content"
                  name="content"
                  value={form.content}
                  onChange={handleChange}
                  placeholder="Write your full blog content here…"
                  rows={18}
                  required
                />
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => navigate('/')}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary" disabled={loading}>
                  {loading ? 'Publishing…' : 'Publish Blog'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
