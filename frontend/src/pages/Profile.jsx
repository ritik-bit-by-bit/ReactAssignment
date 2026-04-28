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
    <div className="app-layout">
      <Navbar />
      <main className="main-content">
        <div className="content-wrapper narrow">
          <div className="page-header">
            <h1>My Profile</h1>
            <p>Manage your nagConnect identity</p>
          </div>

          <div className="profile-grid">
            {/* ── Avatar card ──────────────────────────────── */}
            <div className="profile-avatar-card">
              <div className="profile-avatar-large">
                {avatarSrc ? (
                  <img src={avatarSrc} alt={user?.name} />
                ) : (
                  <span>{initial}</span>
                )}
                <button
                  className="avatar-edit-btn"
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
                <div className="upload-preview-actions">
                  <p className="preview-label">New photo preview</p>
                  <button
                    className="btn-primary small"
                    onClick={handleUploadPic}
                  disabled={false}
                    type="button"
                  >
                    Save Photo
                  </button>
                  <button
                    className="btn-secondary small"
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

              <div className="profile-identity">
                <h2>{user?.name}</h2>
                <p className="profile-email">{user?.email}</p>
                {joinedDate && (
                  <p className="profile-joined">Joined {joinedDate}</p>
                )}
              </div>
            </div>

            {/* ── Bio form ─────────────────────────────────── */}
            <div className="profile-form-card">
              <h3>Bio &amp; Info</h3>
              <form onSubmit={handleSave} className="profile-form">
                <div className="form-group">
                  <label htmlFor="p-name">Full Name *</label>
                  <input
                    id="p-name"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={user?.email || ''}
                    disabled
                    className="input-disabled"
                    readOnly
                  />
                  <span className="field-hint">Email cannot be changed</span>
                </div>

                <div className="form-group">
                  <label htmlFor="p-bio">
                    Short Bio{' '}
                    <span className="optional">(max 500 chars)</span>
                  </label>
                  <input
                    id="p-bio"
                    type="text"
                    name="bio"
                    value={form.bio}
                    onChange={handleChange}
                    placeholder="Software Engineer at Nagarro…"
                    maxLength={500}
                  />
                  <span className="char-count">{form.bio.length}/500</span>
                </div>

                <div className="form-group">
                  <label htmlFor="p-about">
                    About <span className="optional">(max 1000 chars)</span>
                  </label>
                  <textarea
                    id="p-about"
                    name="about"
                    value={form.about}
                    onChange={handleChange}
                    placeholder="Tell the community about yourself, your interests and expertise…"
                    rows={6}
                    maxLength={1000}
                  />
                  <span className="char-count">{form.about.length}/1000</span>
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn-primary" disabled={saving}>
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
