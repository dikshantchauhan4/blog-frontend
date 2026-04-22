import { FiEdit3, FiFileText, FiUsers } from 'react-icons/fi';
import BlogCard from '../components/BlogCard';
import { formatDate } from '../lib/permissions';

export default function HomePage({ blogs, users, currentUser, onNavigate, onOpenBlog }) {
  const publishedBlogs = blogs.filter((blog) => blog.status === 'published');
  const userBlogs = blogs.filter((blog) => blog.authorId === currentUser.id);

  return (
    <div className="mx-auto max-w-7xl">
      <section className="mb-8 rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-bold uppercase text-teal-700 dark:text-teal-300">Home</p>
            <h1 className="mt-2 text-3xl font-black tracking-normal text-slate-950 dark:text-white">Published stories for readers</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">
              This page shows the public reader view. Cards open a read-only blog page with only a back action.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('create')}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-slate-950 px-4 py-3 text-sm font-bold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
          >
            <FiEdit3 className="h-4 w-4" />
            Create Blog
          </button>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-950">
            <FiFileText className="h-5 w-5 text-blue-600 dark:text-blue-300" />
            <p className="mt-3 text-2xl font-black">{publishedBlogs.length}</p>
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Published blogs</p>
          </div>
          <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-950">
            <FiEdit3 className="h-5 w-5 text-teal-700 dark:text-teal-300" />
            <p className="mt-3 text-2xl font-black">{userBlogs.length}</p>
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Your blogs</p>
          </div>
          <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-950">
            <FiUsers className="h-5 w-5 text-violet-700 dark:text-violet-300" />
            <p className="mt-3 text-2xl font-black">{users.length}</p>
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Demo users</p>
          </div>
        </div>
      </section>

      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-950 dark:text-white">Latest published</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Last update {publishedBlogs[0] ? formatDate(publishedBlogs[0].updatedAt) : 'not available'}
          </p>
        </div>
      </div>

      {publishedBlogs.length ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {publishedBlogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} users={users} onOpen={(item) => onOpenBlog(item, 'home')} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center dark:border-slate-700 dark:bg-slate-900">
          <p className="font-bold">No published blogs yet.</p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Create and approve a post to show it here.</p>
        </div>
      )}
    </div>
  );
}
