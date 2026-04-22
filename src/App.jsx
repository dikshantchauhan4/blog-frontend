import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ConfirmModal from './components/ConfirmModal';
import Layout from './components/Layout';
import Toast from './components/Toast';
import { getPermissions } from './lib/permissions';
import BlogAdminPage from './pages/BlogAdminPage';
import BlogEditorPage from './pages/BlogEditorPage';
import BlogViewPage from './pages/BlogViewPage';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SettingsPage from './pages/SettingsPage';
import UsersPage from './pages/UsersPage';
import {
  clearToast,
  createBlog,
  deleteBlog,
  initializeApp,
  loginUser,
  logoutUser,
  navigate,
  openBlog,
  saveSettings,
  saveUser,
  showToast,
  updateBlogStatus,
} from './store/appSlice';

export default function App() {
  const dispatch = useDispatch();
  const { loading, users, blogs, currentUser, settings, route, toast, error } = useSelector((state) => state.app);
  const [confirmConfig, setConfirmConfig] = useState(null);
  const permissions = useMemo(() => getPermissions(currentUser), [currentUser]);

  useEffect(() => {
    dispatch(initializeApp());
  }, [dispatch]);

  useEffect(() => {
    if (!settings) {
      return undefined;
    }

    const applyTheme = () => {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const useDark = settings.theme === 'dark' || (settings.theme === 'system' && prefersDark);
      document.documentElement.classList.toggle('dark', useDark);
    };

    applyTheme();
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    media.addEventListener('change', applyTheme);

    return () => media.removeEventListener('change', applyTheme);
  }, [settings]);

  useEffect(() => {
    if (!toast) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => dispatch(clearToast()), 3500);
    return () => window.clearTimeout(timeoutId);
  }, [dispatch, toast]);

  const emitToast = (payload) => dispatch(showToast(payload));

  const goTo = (name, params = {}) => {
    if (name === 'users' && !permissions.canManageUsers) {
      emitToast({
        title: 'Permission required',
        message: 'Only admins can manage users.',
      });
      return;
    }

    dispatch(navigate({ name, params }));
  };

  const openBlogRoute = (blog, from = route.name) => {
    dispatch(openBlog({ blogId: blog.id, from }));
  };

  const login = async (userId) => {
    try {
      await dispatch(loginUser(userId)).unwrap();
    } catch (message) {
      emitToast({
        title: 'Login unavailable',
        message,
      });
    }
  };

  const logout = async () => {
    await dispatch(logoutUser()).unwrap();
  };

  const currentBlog = route.name === 'blog' ? blogs.find((blog) => blog.id === route.blogId) : null;

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100 text-slate-950 dark:bg-slate-950 dark:text-white">
        <div className="rounded-lg border border-slate-200 bg-white p-6 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="text-lg font-black">Loading Blog Champ</p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            {error || 'Preparing IndexedDB data'}
          </p>
        </div>
      </div>
    );
  }

  if (!currentUser || !settings) {
    return (
      <>
        <LoginPage users={users} onLogin={login} />
        <Toast toast={toast} onClose={() => dispatch(clearToast())} />
      </>
    );
  }

  const renderRoute = () => {
    if (route.name === 'create') {
      return (
        <BlogEditorPage
          currentUser={currentUser}
          onCreateBlog={(blog) => dispatch(createBlog(blog)).unwrap()}
          onNavigate={goTo}
          showToast={emitToast}
        />
      );
    }

    if (route.name === 'blogs') {
      return (
        <BlogAdminPage
          blogs={blogs}
          users={users}
          currentUser={currentUser}
          onOpenBlog={openBlogRoute}
          onStatusChange={(blogId, status) => dispatch(updateBlogStatus({ blogId, status })).unwrap()}
          onDeleteBlog={(blogId) => dispatch(deleteBlog(blogId)).unwrap()}
          requestConfirm={setConfirmConfig}
          showToast={emitToast}
        />
      );
    }

    if (route.name === 'users') {
      return (
        <UsersPage
          users={users}
          currentUser={currentUser}
          onSaveUser={(user) => dispatch(saveUser(user)).unwrap()}
          showToast={emitToast}
        />
      );
    }

    if (route.name === 'settings') {
      return (
        <SettingsPage
          settings={settings}
          onSettingsChange={(nextSettings) => dispatch(saveSettings(nextSettings)).unwrap()}
          showToast={emitToast}
        />
      );
    }

    if (route.name === 'blog') {
      return <BlogViewPage blog={currentBlog} users={users} onBack={() => goTo(route.from || 'home')} />;
    }

    return (
      <HomePage
        blogs={blogs}
        users={users}
        currentUser={currentUser}
        onNavigate={goTo}
        onOpenBlog={openBlogRoute}
      />
    );
  };

  return (
    <>
      <Layout route={route} user={currentUser} onNavigate={goTo} onLogout={logout}>
        {renderRoute()}
      </Layout>
      <ConfirmModal config={confirmConfig} onClose={() => setConfirmConfig(null)} />
      <Toast toast={toast} onClose={() => dispatch(clearToast())} />
    </>
  );
}
