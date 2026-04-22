import { FiArrowLeft } from 'react-icons/fi';
import { StatusBadge } from '../components/Badges';
import BlogCover from '../components/BlogCover';
import { findAuthor, formatDate } from '../lib/permissions';

export default function BlogViewPage({ blog, users, onBack }) {
  const author = findAuthor(users, blog?.authorId);

  if (!blog) {
    return (
      <div className="mx-auto max-w-4xl rounded-lg border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
        <p className="font-bold">Blog not found.</p>
        <button
          type="button"
          onClick={onBack}
          className="mt-4 inline-flex items-center gap-2 rounded-md bg-slate-950 px-4 py-2 text-sm font-bold text-white dark:bg-white dark:text-slate-950"
        >
          <FiArrowLeft className="h-4 w-4" />
          Back
        </button>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-4xl">
      <button
        type="button"
        onClick={onBack}
        className="mb-5 inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
      >
        <FiArrowLeft className="h-4 w-4" />
        Back
      </button>

      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <BlogCover blog={blog} className="h-48" />
        <div className="p-6 sm:p-8">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <StatusBadge status={blog.status} />
            <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
              Updated {formatDate(blog.updatedAt)}
            </span>
          </div>
          <h1 className="text-4xl font-black leading-tight text-slate-950 dark:text-white">{blog.title}</h1>
          <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-300">{blog.excerpt}</p>
          <div className="mt-6 flex items-center gap-3 border-y border-slate-200 py-4 dark:border-slate-800">
            <span
              className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white"
              style={{ background: author?.avatarColor || '#475569' }}
            >
              {author?.name
                ?.split(' ')
                .map((part) => part[0])
                .join('')
                .slice(0, 2) || 'BC'}
            </span>
            <div>
              <p className="text-sm font-bold text-slate-950 dark:text-white">{author?.name || 'Unknown author'}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {blog.publishedAt ? `Published ${formatDate(blog.publishedAt)}` : 'Not published yet'}
              </p>
            </div>
          </div>
          <div className="blog-content mt-8" dangerouslySetInnerHTML={{ __html: blog.contentHtml }} />
        </div>
      </div>
    </article>
  );
}
