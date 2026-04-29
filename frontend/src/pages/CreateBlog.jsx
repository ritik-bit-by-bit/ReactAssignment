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
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16">
        <div className="max-w-[840px] mx-auto px-9 py-8">
          <div className="mb-7 pt-2">
            <h1 className="text-[1.9rem] font-bold">Create New Blog</h1>
            <p className="text-gray-500 mt-1">Share your insights with the Nagarro community</p>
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
                  placeholder="An engaging blog title…"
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
                  placeholder="React, DevOps, JavaScript…"
                  className="w-full px-[14px] py-[10px] rounded-md border-[1.5px] border-gray-200 bg-white text-secondary text-[0.95rem] outline-none transition-all focus:border-primary focus:shadow-[0_0_0_3px_rgba(0,166,81,0.12)]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="excerpt" className="text-sm font-medium text-secondary">
                  Excerpt <span className="text-gray-400 font-normal text-xs">(short summary)</span>
                </label>
                <input
                  id="excerpt"
                  type="text"
                  name="excerpt"
                  value={form.excerpt}
                  onChange={handleChange}
                  placeholder="A brief summary of your blog…"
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
                  placeholder="Write your full blog content here…"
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
