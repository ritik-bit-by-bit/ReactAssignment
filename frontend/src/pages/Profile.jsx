import { useState, useRef } from 'react';
import Navbar from '../components/Navbar';
import { useSelector, useDispatch } from 'react-redux';
import { updateUser } from '../store/userSlice';
import toast from 'react-hot-toast';

export default function Profile() {
  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    about: user?.about || '',
  });
  const [saving, setSaving] = useState(false);
  const [previewPic, setPreviewPic] = useState(null);
  const fileInputRef = useRef(null);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      toast.error('Image must be under 2 MB');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => setPreviewPic(ev.target.result);
    reader.readAsDataURL(file);
  };

  const handleUploadPic = () => {
    if (!previewPic) return;
    dispatch(updateUser({ profilePic: previewPic }));
    setPreviewPic(null);
    fileInputRef.current.value = '';
    toast.success('Profile picture updated!');
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error('Name is required');
      return;
    }
    setSaving(true);
    dispatch(updateUser(form));
    toast.success('Profile updated!');
    setSaving(false);
  };

  const avatarSrc = previewPic || user?.profilePic;
  const initial = user?.name?.charAt(0).toUpperCase() || '?';

  const joinedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
      })
    : null;

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16">
        <div className="max-w-[840px] mx-auto px-9 py-8">
          <div className="mb-7 pt-2">
            <h1 className="text-[1.9rem] font-bold">My Profile</h1>
            <p className="text-gray-500 mt-1">Manage your nagConnect identity</p>
          </div>

          <div className="grid grid-cols-[300px_1fr] gap-7 items-start">
            {/* ── Avatar card ──────────────────────────────── */}
            <div className="bg-white rounded-2xl py-8 px-6 shadow-brand-sm border border-gray-200 text-center sticky top-[88px]">
              <div className="w-[120px] h-[120px] rounded-full bg-primary text-white flex items-center justify-center text-[2.6rem] font-extrabold mx-auto mb-4 overflow-hidden relative border-4 border-primary-light">
                {avatarSrc ? (
                  <img src={avatarSrc} alt={user?.name} className="w-full h-full object-cover" />
                ) : (
                  <span>{initial}</span>
                )}
                <button
                  className="absolute bottom-1 right-1 w-[30px] h-[30px] rounded-full bg-primary text-white text-xs border-2 border-white flex items-center justify-center cursor-pointer transition-all hover:bg-primary-dark hover:scale-110"
                  onClick={() => fileInputRef.current?.click()}
                  title="Change photo"
                  type="button"
                >
                  📷
                </button>
              </div>

              <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                onChange={handleFileSelect}
                style={{ display: 'none' }}
              />

              {previewPic && (
                <div className="mt-3.5 flex flex-col gap-2 items-center">
                  <p className="text-xs text-gray-400">New photo preview</p>
                  <button
                    className="inline-flex items-center justify-center gap-1.5 py-[7px] px-4 rounded-md bg-primary text-white text-sm font-semibold border-none cursor-pointer transition-all hover:bg-primary-dark"
                    onClick={handleUploadPic}
                    type="button"
                  >
                    Save Photo
                  </button>
                  <button
                    className="inline-flex items-center justify-center py-[7px] px-4 rounded-md bg-white text-gray-500 text-sm font-medium border-[1.5px] border-gray-200 transition-all hover:border-primary hover:text-primary cursor-pointer"
                    type="button"
                    onClick={() => {
                      setPreviewPic(null);
                      fileInputRef.current.value = '';
                    }}
                  >
                    Cancel
                  </button>
                </div>
              )}

              <div className="mt-5">
                <h2 className="text-xl font-bold">{user?.name}</h2>
                <p className="text-gray-500 text-sm mt-1">{user?.email}</p>
                {joinedDate && (
                  <p className="text-gray-400 text-xs mt-1">Joined {joinedDate}</p>
                )}
              </div>
            </div>

            {/* ── Bio form ─────────────────────────────────── */}
            <div className="bg-white rounded-2xl p-10 shadow-brand-sm border border-gray-200">
              <h3 className="text-xl font-bold mb-6 text-secondary">Bio &amp; Info</h3>
              <form onSubmit={handleSave} className="flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="p-name" className="text-sm font-medium text-secondary">Full Name *</label>
                  <input
                    id="p-name"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                    className="w-full px-[14px] py-[10px] rounded-md border-[1.5px] border-gray-200 bg-white text-secondary text-[0.95rem] outline-none transition-all focus:border-primary focus:shadow-[0_0_0_3px_rgba(0,166,81,0.12)]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-secondary">Email</label>
                  <input
                    type="email"
                    value={user?.email || ''}
                    disabled
                    readOnly
                    className="w-full px-[14px] py-[10px] rounded-md border-[1.5px] border-gray-200 bg-gray-50 text-gray-500 text-[0.95rem] outline-none cursor-not-allowed"
                  />
                  <span className="text-xs text-gray-400 mt-1">Email cannot be changed</span>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="p-bio" className="text-sm font-medium text-secondary">
                    Short Bio{' '}
                    <span className="text-gray-400 font-normal text-xs">(max 500 chars)</span>
                  </label>
                  <input
                    id="p-bio"
                    type="text"
                    name="bio"
                    value={form.bio}
                    onChange={handleChange}
                    placeholder="Software Engineer at Nagarro…"
                    maxLength={500}
                    className="w-full px-[14px] py-[10px] rounded-md border-[1.5px] border-gray-200 bg-white text-secondary text-[0.95rem] outline-none transition-all focus:border-primary focus:shadow-[0_0_0_3px_rgba(0,166,81,0.12)]"
                  />
                  <span className="text-xs text-gray-400 text-right mt-0.5">{form.bio.length}/500</span>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="p-about" className="text-sm font-medium text-secondary">
                    About <span className="text-gray-400 font-normal text-xs">(max 1000 chars)</span>
                  </label>
                  <textarea
                    id="p-about"
                    name="about"
                    value={form.about}
                    onChange={handleChange}
                    placeholder="Tell the community about yourself, your interests and expertise…"
                    rows={6}
                    maxLength={1000}
                    className="w-full px-[14px] py-[10px] rounded-md border-[1.5px] border-gray-200 bg-white text-secondary text-[0.95rem] outline-none transition-all focus:border-primary focus:shadow-[0_0_0_3px_rgba(0,166,81,0.12)] resize-y"
                  />
                  <span className="text-xs text-gray-400 text-right mt-0.5">{form.about.length}/1000</span>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center justify-center gap-1.5 py-[11px] px-[26px] rounded-md bg-primary text-white text-[0.95rem] font-semibold border-none cursor-pointer transition-all hover:bg-primary-dark hover:-translate-y-px hover:shadow-primary-lg disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {saving ? 'Saving…' : 'Save Profile'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
