import { createSlice } from '@reduxjs/toolkit';

// Load persisted user from localStorage on app start
const loadUser = () => {
  try {
    const stored = localStorage.getItem('nc_user');
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};

const persist = (state) => {
  try {
    localStorage.setItem('nc_user', JSON.stringify(state));
  } catch {}
};

const stored = loadUser();

const initialState = {
  id: stored?.id || null,
  name: stored?.name || '',
  bio: stored?.bio || '',
  about: stored?.about || '',
  email: stored?.email || '',
  profilePic: stored?.profilePic || '',
  isSetup: !!stored?.id,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action) => {
      const u = action.payload;
      state.id = u._id || u.id || state.id;
      state.name = u.name ?? state.name;
      state.bio = u.bio ?? state.bio;
      state.about = u.about ?? state.about;
      state.email = u.email ?? state.email;
      state.profilePic = u.profilePic ?? state.profilePic;
      state.isSetup = true;
      persist({ ...state });
    },
    updateUser: (state, action) => {
      const u = action.payload;
      if (u.name !== undefined) state.name = u.name;
      if (u.bio !== undefined) state.bio = u.bio;
      if (u.about !== undefined) state.about = u.about;
      if (u.email !== undefined) state.email = u.email;
      if (u.profilePic !== undefined) state.profilePic = u.profilePic;
      persist({ ...state });
    },
    clearUser: (state) => {
      state.id = null;
      state.name = '';
      state.bio = '';
      state.about = '';
      state.email = '';
      state.profilePic = '';
      state.isSetup = false;
      localStorage.removeItem('nc_user');
    },
  },
});

export const { setUser, updateUser, clearUser } = userSlice.actions;
export default userSlice.reducer;
