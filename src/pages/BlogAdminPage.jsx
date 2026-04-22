import { useMemo, useState } from 'react';
import { FiCheckCircle, FiEye, FiRefreshCw, FiSend, FiTrash2 } from 'react-icons/fi';
import { StatusBadge } from '../components/Badges';
import Tooltip from '../components/Tooltip';
import {
  canSubmitBlog,
  findAuthor,
  formatDate,
  getPermissions,
  getVisibleBlogs,
  statusMeta,
} from '../lib/permissions';

const filters = [
  { id: 'all', label: 'All' },
  { id: 'draft', label: 'Draft' },
  { id: 'pending_review', label: 'Pending' },
  { id: 'published', label: 'Published' },
];

function ActionButton({ label, icon: Icon, onClick, disabled }) {
  const button = (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-slate-600 transition hover:bg-slate-50 hover:text-slate-950 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white ${
        disabled ? 'cursor-not-allowed opacity-40' : ''
      }`}
      aria-label={label}
    >
      <Icon className="h-4 w-4" />
    </button>
  );

  return <Tooltip label={label}>{button}</Tooltip>;
}

export default function BlogAdminPage({
  blogs,
  users,
  currentUser,
  onOpenBlog,
  onStatusChange,
  onDeleteBlog,
  requestConfirm,
  showToast,
}) {
  const permissions = getPermissions(currentUser);
  const [filter, setFilter] = useState('all');
  const visibleBlogs = getVisibleBlogs(currentUser, blogs);
  const filteredBlogs = useMemo(
    () => (filter === 'all' ? visibleBlogs : visibleBlogs.filter((blog) => blog.status === filter)),
    [filter, visibleBlogs],
  );

  const statusCounts = visibleBlogs.reduce(
    (counts, blog) => ({
      ...counts,
      [blog.status]: (counts[blog.status] || 0) + 1,
    }),
    {},
  );

  const confirmStatus = (blog, status) => {
    const statusLabel = statusMeta[status]?.label || status;
    requestConfirm({
      title: `Move blog to ${statusLabel}`,
      message: `This will update "${blog.title}" and notify the workspace with the new status.`,
      confirmLabel: `Set ${statusLabel}`,
      onConfirm: async () => {
        await onStatusChange(blog.id, status);
        showToast({
          type: 'success',
          title: 'Status updated',
          message: `"${blog.title}" is now ${statusLabel}.`,
        });
      },
    });
  };

  const confirmDelete = (blog) => {
    requestConfirm({
      title: 'Delete blog',
      message: `This removes "${blog.title}" from the local IndexedDB store.`,
      confirmLabel: 'Delete',
      onConfirm: async () => {
        await onDeleteBlog(blog.id);
        showToast({
          type: 'success',
          title: 'Blog deleted',
          message: `"${blog.title}" was removed.`,
        });
      },
    });
  };

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-6 flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p className="text-sm font-bold uppercase text-teal-700 dark:text-teal-300">
            {permissions.canViewAllBlogs ? 'All Blogs' : 'My Blogs'}
          </p>
          <h1 className="mt-2 text-3xl font-black text-slate-950 dark:text-white">Review and publishing queue</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">
            Admins and editors see every user blog. Authors see their own drafts, review requests, and published status.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`rounded-md px-3 py-2 text-sm font-bold ${
                filter === item.id
                  ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                  : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-5 grid gap-3 md:grid-cols-3">
        {['draft', 'pending_review', 'published'].map((status) => (
          <div key={status} className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <StatusBadge status={status} />
            <p className="mt-3 text-2xl font-black text-slate-950 dark:text-white">{statusCounts[status] || 0}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">{statusMeta[status].label} blogs</p>
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="hidden grid-cols-[1.5fr_0.7fr_0.6fr_0.7fr_10rem] gap-4 border-b border-slate-200 px-5 py-3 text-xs font-bold uppercase text-slate-500 dark:border-slate-800 dark:text-slate-400 lg:grid">
          <span>Blog</span>
          <span>Author</span>
          <span>Status</span>
          <span>Updated</span>
          <span className="text-right">Actions</span>
        </div>

        {filteredBlogs.length ? (
          filteredBlogs.map((blog) => {
            const author = findAuthor(users, blog.authorId);
            const canPublish = permissions.canPublishBlogs && blog.status !== 'published';
            const canDraft = permissions.canMoveBlogsToDraft && blog.status !== 'draft';
            const canSubmit = canSubmitBlog(currentUser, blog);

            return (
              <div
                key={blog.id}
                className="grid gap-4 border-b border-slate-100 px-5 py-4 last:border-b-0 dark:border-slate-800 lg:grid-cols-[1.5fr_0.7fr_0.6fr_0.7fr_10rem] lg:items-center"
              >
                <div className="min-w-0">
                  <p className="truncate text-base font-bold text-slate-950 dark:text-white">{blog.title}</p>
                  <p className="mt-1 line-clamp-1 text-sm text-slate-500 dark:text-slate-400">{blog.excerpt}</p>
                </div>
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
                  <span className="min-w-0 truncate text-sm font-semibold text-slate-700 dark:text-slate-200">
                    {author?.name || 'Unknown'}
                  </span>
                </div>
                <StatusBadge status={blog.status} />
                <span className="text-sm text-slate-500 dark:text-slate-400">{formatDate(blog.updatedAt)}</span>
                <div className="flex justify-start gap-2 lg:justify-end">
                  <ActionButton label="View blog" icon={FiEye} onClick={() => onOpenBlog(blog, 'blogs')} />
                  {canSubmit ? (
                    <ActionButton label="Submit for review" icon={FiSend} onClick={() => confirmStatus(blog, 'pending_review')} />
                  ) : null}
                  <ActionButton
                    label="Publish"
                    icon={FiCheckCircle}
                    disabled={!canPublish}
                    onClick={() => confirmStatus(blog, 'published')}
                  />
                  <ActionButton
                    label="Move to draft"
                    icon={FiRefreshCw}
                    disabled={!canDraft}
                    onClick={() => confirmStatus(blog, 'draft')}
                  />
                  <ActionButton
                    label={permissions.canDeleteBlogs ? 'Delete' : 'Admin only'}
                    icon={FiTrash2}
                    disabled={!permissions.canDeleteBlogs}
                    onClick={() => confirmDelete(blog)}
                  />
                </div>
              </div>
            );
          })
        ) : (
          <div className="p-8 text-center">
            <p className="font-bold text-slate-950 dark:text-white">No blogs match this filter.</p>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Create a blog or switch filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
