import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setUser } from '../store/userSlice';
import { genId } from '../store/blogsSlice';
import toast from 'react-hot-toast';

export default function SetupModal() {
  const [form, setForm] = useState({ name: '', email: '' });
  const dispatch = useDispatch();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error('Please enter your name');
      return;
    }
    dispatch(
      setUser({
        _id: genId(),
        name: form.name.trim(),
        email: form.email.trim(),
        bio: '',
        about: '',
        profilePic: '',
      })
    );
    toast.success(`Welcome to nagConnect, ${form.name.trim()}! 🎉`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-6">
      <div className="bg-white rounded-2xl p-10 w-full max-w-md shadow-2xl border border-gray-100 text-center">
        {/* Brand */}
        <div className="flex items-baseline justify-center gap-1 mb-1">
          <span className="text-[1.75rem] font-extrabold text-primary tracking-[-1px]">nag</span>
          <span className="text-[1.75rem] font-extrabold text-secondary tracking-[-1px]">Connect</span>
        </div>
        <p className="text-sm text-gray-400 mb-5">by Nagarro</p>

        <h2 className="text-2xl font-bold mb-2">Welcome! Let&apos;s get you set up</h2>
        <p className="text-sm text-gray-500 mb-6">
          Tell us your name to start reading and writing blogs.
        </p>

        <form className="flex flex-col gap-4 text-left" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="setup-name" className="text-sm font-medium text-secondary">Full Name *</label>
            <input
              id="setup-name"
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Ritik Yadav"
              autoFocus
              required
              className="w-full px-[14px] py-[10px] rounded-md border-[1.5px] border-gray-200 bg-white text-secondary text-[0.95rem] outline-none transition-all focus:border-primary focus:shadow-[0_0_0_3px_rgba(0,166,81,0.12)]"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="setup-email" className="text-sm font-medium text-secondary">
              Email <span className="text-gray-400 font-normal text-xs">(optional)</span>
            </label>
            <input
              id="setup-email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@nagarro.com"
              className="w-full px-[14px] py-[10px] rounded-md border-[1.5px] border-gray-200 bg-white text-secondary text-[0.95rem] outline-none transition-all focus:border-primary focus:shadow-[0_0_0_3px_rgba(0,166,81,0.12)]"
            />
          </div>
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-1.5 py-3 px-6 rounded-md bg-primary text-white text-[0.95rem] font-semibold border-none cursor-pointer transition-all hover:bg-primary-dark hover:-translate-y-px hover:shadow-primary-lg"
          >
            Enter nagConnect →
          </button>
        </form>
      </div>
    </div>
  );
}
