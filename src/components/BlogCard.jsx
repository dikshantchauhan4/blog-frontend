import { FiArrowRight } from 'react-icons/fi';
import { findAuthor, formatDate } from '../lib/permissions';
import { StatusBadge } from './Badges';
import BlogCover from './BlogCover';

export default function BlogCard({ blog, users, onOpen, showStatus = false }) {
  const author = findAuthor(users, blog.authorId);

  return (
    <button
      type="button"
      onClick={() => onOpen(blog)}
      className="group flex h-full min-h-72 flex-col overflow-hidden rounded-lg border border-slate-200 bg-white text-left shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-soft dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
    >
      <BlogCover blog={blog} className="h-28" />
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {formatDate(blog.publishedAt || blog.updatedAt)}
          </span>
          {showStatus ? <StatusBadge status={blog.status} /> : null}
        </div>
        <h3 className="text-xl font-bold leading-tight text-slate-950 dark:text-white">{blog.title}</h3>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{blog.excerpt}</p>
        <div className="mt-auto flex items-center justify-between pt-6">
          <div className="flex items-center gap-2">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white"
              style={{ background: author?.avatarColor || '#475569' }}
            >
              {author?.name
                ?.split(' ')
                .map((part) => part[0])
                .join('')
                .slice(0, 2) || 'BC'}
            </span>
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{author?.name || 'Unknown'}</span>
          </div>
          <FiArrowRight className="h-5 w-5 text-slate-400 transition group-hover:translate-x-1 group-hover:text-slate-900 dark:group-hover:text-white" />
        </div>
      </div>
    </button>
  );
}
