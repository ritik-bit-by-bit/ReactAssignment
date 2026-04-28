import { createSlice } from '@reduxjs/toolkit';

const STORAGE_KEY = 'nc_blogs';

const load = () => {
  try {
    const s = localStorage.getItem(STORAGE_KEY);
    return s ? JSON.parse(s) : [];
  } catch {
    return [];
  }
};

const persist = (blogs) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs));
  } catch {}
};

export const genId = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2);

const blogsSlice = createSlice({
  name: 'blogs',
  initialState: { blogs: load() },
  reducers: {
    addBlog: (state, action) => {
      state.blogs.unshift(action.payload);
      persist(state.blogs);
    },
    updateBlog: (state, action) => {
      const idx = state.blogs.findIndex((b) => b.id === action.payload.id);
      if (idx !== -1) {
        state.blogs[idx] = { ...state.blogs[idx], ...action.payload };
        persist(state.blogs);
      }
    },
    deleteBlog: (state, action) => {
      state.blogs = state.blogs.filter((b) => b.id !== action.payload);
      persist(state.blogs);
    },
    toggleLike: (state, action) => {
      const { blogId, userId } = action.payload;
      const blog = state.blogs.find((b) => b.id === blogId);
      if (blog) {
        const idx = blog.likes.indexOf(userId);
        if (idx === -1) blog.likes.push(userId);
        else blog.likes.splice(idx, 1);
        persist(state.blogs);
      }
    },
    addComment: (state, action) => {
      const { blogId, comment } = action.payload;
      const blog = state.blogs.find((b) => b.id === blogId);
      if (blog) {
        blog.comments.push(comment);
        persist(state.blogs);
      }
    },
    deleteComment: (state, action) => {
      const { blogId, commentId } = action.payload;
      const blog = state.blogs.find((b) => b.id === blogId);
      if (blog) {
        blog.comments = blog.comments.filter((c) => c.id !== commentId);
        persist(state.blogs);
      }
    },
  },
});

export const { addBlog, updateBlog, deleteBlog, toggleLike, addComment, deleteComment } =
  blogsSlice.actions;
export default blogsSlice.reducer;
