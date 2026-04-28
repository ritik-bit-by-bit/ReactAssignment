import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { updateBlog } from '../store/blogsSlice';
import Navbar from '../components/Navbar';
import toast from 'react-hot-toast';

export default function EditBlog() {
  const { id } = useParams();
  const [form, setForm] = useState({
    title: '',
    content: '',
    tags: '',
    excerpt: '',
    coverImage: '',
  });
  const [fetching, setFetching] = useState(true);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const blog = useSelector((state) =>
    state.blogs.blogs.find((b) => b.id === id)
  );

  useEffect(() => {
    if (!blog) {
      toast.error('Blog not found');
      navigate('/');
      return;
    }
    setForm({
      title: blog.title || '',
      content: blog.content || '',
      tags: blog.tags?.join(', ') || '',
      excerpt: blog.excerpt || '',
      coverImage: blog.coverImage || '',
    });
    setFetching(false);
  }, [blog, navigate]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) {
      toast.error('Title and content are required');
      return;
    }
    setLoading(true);
    dispatch(
      updateBlog({
        id,
        title: form.title.trim(),
        content: form.content.trim(),
        excerpt:
          form.excerpt.trim() ||
          form.content.substring(0, 200) + (form.content.length > 200 ? '…' : ''),
        tags: form.tags
          ? form.tags.split(',').map((t) => t.trim()).filter(Boolean)
          : [],
        coverImage: form.coverImage.trim(),
        updatedAt: new Date().toISOString(),
      })
    );
    toast.success('Blog updated!');
    setLoading(false);
    navigate('/');
  };

  if (fetching) {
    return (
      <div className="app-layout">
        <Navbar />
        <div className="page-loader">
          <div className="loader-spinner" />
        </div>
      </div>
    );
  }

  return (
    <div className="app-layout">
      <Navbar />
      <main className="main-content">
        <div className="content-wrapper narrow">
          <div className="page-header">
            <h1>Edit Blog</h1>
            <p>Update your blog post</p>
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
                />
              </div>

              <div className="form-group">
                <label htmlFor="excerpt">
                  Excerpt <span className="optional">(optional)</span>
                </label>
                <input
                  id="excerpt"
                  type="text"
                  name="excerpt"
                  value={form.excerpt}
                  onChange={handleChange}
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
                  {loading ? 'Saving…' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
