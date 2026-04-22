import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  clearSession,
  deleteOne,
  getUserSettings,
  loadInitialData,
  putOne,
  saveSession,
} from '../data/db';

const initialRoute = { name: 'home' };

function sortBlogs(blogs) {
  return [...blogs].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
}

export const initializeApp = createAsyncThunk('app/initialize', async () => {
  const data = await loadInitialData();
  const savedUser = data.users.find((user) => user.id === data.session?.currentUserId && user.status === 'active');

  if (!savedUser) {
    return {
      users: data.users,
      blogs: data.blogs,
      currentUser: null,
      settings: null,
      route: initialRoute,
    };
  }

  const settings = await getUserSettings(savedUser.id);
  return {
    users: data.users,
    blogs: data.blogs,
    currentUser: savedUser,
    settings,
    route: { name: settings.defaultLanding || 'home' },
  };
});

export const loginUser = createAsyncThunk('app/loginUser', async (userId, { getState, rejectWithValue }) => {
  const user = getState().app.users.find((item) => item.id === userId);

  if (!user || user.status !== 'active') {
    return rejectWithValue('This user is disabled or unavailable.');
  }

  const settings = await getUserSettings(user.id);
  await saveSession(user.id);

  return {
    user,
    settings,
    route: { name: settings.defaultLanding || 'home' },
  };
});

export const logoutUser = createAsyncThunk('app/logoutUser', async () => {
  await clearSession();
});

export const createBlog = createAsyncThunk('app/createBlog', async (blog) => {
  await putOne('blogs', blog);
  return blog;
});

export const updateBlogStatus = createAsyncThunk('app/updateBlogStatus', async ({ blogId, status }, { getState }) => {
  const { blogs, currentUser } = getState().app;
  const blog = blogs.find((item) => item.id === blogId);
  const now = new Date().toISOString();
  const updated = {
    ...blog,
    status,
    updatedAt: now,
    publishedAt: status === 'published' ? now : null,
    approvedBy: status === 'published' ? currentUser.id : null,
  };

  await putOne('blogs', updated);
  return updated;
});

export const deleteBlog = createAsyncThunk('app/deleteBlog', async (blogId) => {
  await deleteOne('blogs', blogId);
  return blogId;
});

export const saveUser = createAsyncThunk('app/saveUser', async (user) => {
  await putOne('users', user);
  return user;
});

export const saveSettings = createAsyncThunk('app/saveSettings', async (settings) => {
  await putOne('settings', settings);
  return settings;
});

const appSlice = createSlice({
  name: 'app',
  initialState: {
    loading: true,
    users: [],
    blogs: [],
    currentUser: null,
    settings: null,
    route: initialRoute,
    toast: null,
    error: null,
  },
  reducers: {
    navigate(state, action) {
      state.route = { name: action.payload.name, ...(action.payload.params || {}) };
    },
    openBlog(state, action) {
      state.route = {
        name: 'blog',
        blogId: action.payload.blogId,
        from: action.payload.from || state.route.name,
      };
    },
    showToast(state, action) {
      state.toast = action.payload;
    },
    clearToast(state) {
      state.toast = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(initializeApp.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload.users;
        state.blogs = sortBlogs(action.payload.blogs);
        state.currentUser = action.payload.currentUser;
        state.settings = action.payload.settings;
        state.route = action.payload.route;
        state.error = null;
      })
      .addCase(initializeApp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to initialize app.';
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.currentUser = action.payload.user;
        state.settings = action.payload.settings;
        state.route = action.payload.route;
        state.error = null;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.currentUser = null;
        state.settings = null;
        state.route = initialRoute;
      })
      .addCase(createBlog.fulfilled, (state, action) => {
        state.blogs = sortBlogs([action.payload, ...state.blogs]);
      })
      .addCase(updateBlogStatus.fulfilled, (state, action) => {
        state.blogs = sortBlogs(state.blogs.map((blog) => (blog.id === action.payload.id ? action.payload : blog)));
      })
      .addCase(deleteBlog.fulfilled, (state, action) => {
        state.blogs = state.blogs.filter((blog) => blog.id !== action.payload);
      })
      .addCase(saveUser.fulfilled, (state, action) => {
        const exists = state.users.some((user) => user.id === action.payload.id);
        state.users = exists
          ? state.users.map((user) => (user.id === action.payload.id ? action.payload : user))
          : [...state.users, action.payload];

        if (state.currentUser?.id === action.payload.id) {
          state.currentUser = action.payload;
        }
      })
      .addCase(saveSettings.fulfilled, (state, action) => {
        state.settings = action.payload;
      });
  },
});

export const { clearToast, navigate, openBlog, showToast } = appSlice.actions;
export default appSlice.reducer;
