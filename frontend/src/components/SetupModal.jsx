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
    <div className="setup-overlay">
      <div className="setup-modal">
        {/* Brand */}
        <div className="setup-brand">
          <span className="brand-nag">nag</span>
          <span className="brand-connect">Connect</span>
        </div>
        <p className="setup-tagline">by Nagarro</p>

        <h2>Welcome! Let's get you set up</h2>
        <p className="setup-subtitle">
          Tell us your name to start reading and writing blogs.
        </p>

        <form className="setup-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="setup-name">Full Name *</label>
            <input
              id="setup-name"
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Ritik Yadav"
              autoFocus
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="setup-email">
              Email <span className="optional">(optional)</span>
            </label>
            <input
              id="setup-email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@nagarro.com"
            />
          </div>
          <button
            type="submit"
            className="btn-primary full-width"
          >
            Enter nagConnect →
          </button>
        </form>
      </div>
    </div>
  );
}
