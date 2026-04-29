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
      <div className="min-h-screen">
        <Navbar />
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
          <div className="w-11 h-11 border-4 border-primary-light border-t-primary rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16">
        <div className="max-w-[840px] mx-auto px-9 py-8">
          <div className="mb-7 pt-2">
            <h1 className="text-[1.9rem] font-bold">Edit Blog</h1>
            <p className="text-gray-500 mt-1">Update your blog post</p>
          </div>

          <div className="bg-white rounded-2xl p-10 shadow-brand-sm border border-gray-200">
            <form onSubmit={handleSubmit} className="flex flex-col gap-[22px]">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="title" className="text-sm font-medium text-secondary">Title *</label>
                <input
                  id="title"
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  maxLength={200}
                  required
                  className="w-full px-[14px] py-[10px] rounded-md border-[1.5px] border-gray-200 bg-white text-secondary text-[0.95rem] outline-none transition-all focus:border-primary focus:shadow-[0_0_0_3px_rgba(0,166,81,0.12)]"
                />
                <span className="text-xs text-gray-400 text-right mt-0.5">{form.title.length}/200</span>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="coverImage" className="text-sm font-medium text-secondary">
                  Cover Image URL{' '}
                  <span className="text-gray-400 font-normal text-xs">(optional)</span>
                </label>
                <input
                  id="coverImage"
                  type="url"
                  name="coverImage"
                  value={form.coverImage}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                  className="w-full px-[14px] py-[10px] rounded-md border-[1.5px] border-gray-200 bg-white text-secondary text-[0.95rem] outline-none transition-all focus:border-primary focus:shadow-[0_0_0_3px_rgba(0,166,81,0.12)]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="tags" className="text-sm font-medium text-secondary">
                  Tags <span className="text-gray-400 font-normal text-xs">(comma-separated)</span>
                </label>
                <input
                  id="tags"
                  type="text"
                  name="tags"
                  value={form.tags}
                  onChange={handleChange}
                  className="w-full px-[14px] py-[10px] rounded-md border-[1.5px] border-gray-200 bg-white text-secondary text-[0.95rem] outline-none transition-all focus:border-primary focus:shadow-[0_0_0_3px_rgba(0,166,81,0.12)]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="excerpt" className="text-sm font-medium text-secondary">
                  Excerpt <span className="text-gray-400 font-normal text-xs">(optional)</span>
                </label>
                <input
                  id="excerpt"
                  type="text"
                  name="excerpt"
                  value={form.excerpt}
                  onChange={handleChange}
                  maxLength={300}
                  className="w-full px-[14px] py-[10px] rounded-md border-[1.5px] border-gray-200 bg-white text-secondary text-[0.95rem] outline-none transition-all focus:border-primary focus:shadow-[0_0_0_3px_rgba(0,166,81,0.12)]"
                />
                <span className="text-xs text-gray-400 text-right mt-0.5">{form.excerpt.length}/300</span>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="content" className="text-sm font-medium text-secondary">Content *</label>
                <textarea
                  id="content"
                  name="content"
                  value={form.content}
                  onChange={handleChange}
                  rows={18}
                  required
                  className="w-full px-[14px] py-[10px] rounded-md border-[1.5px] border-gray-200 bg-white text-secondary text-[0.95rem] outline-none transition-all focus:border-primary focus:shadow-[0_0_0_3px_rgba(0,166,81,0.12)] resize-y"
                />
              </div>

              <div className="flex gap-3 justify-end pt-2">
                <button
                  type="button"
                  className="inline-flex items-center justify-center py-[11px] px-[26px] rounded-md bg-white text-gray-500 text-[0.95rem] font-medium border-[1.5px] border-gray-200 transition-all hover:border-primary hover:text-primary cursor-pointer"
                  onClick={() => navigate('/')}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-1.5 py-[11px] px-[26px] rounded-md bg-primary text-white text-[0.95rem] font-semibold border-none cursor-pointer transition-all hover:bg-primary-dark hover:-translate-y-px hover:shadow-primary-lg disabled:opacity-60 disabled:cursor-not-allowed"
                >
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
