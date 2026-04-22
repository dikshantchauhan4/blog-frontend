export const roles = {
  admin: {
    label: 'Admin',
    description: 'Full publishing and user management access',
  },
  editor: {
    label: 'Editor',
    description: 'Can review, publish, and return blogs to draft',
  },
  author: {
    label: 'Author',
    description: 'Can write blogs and track their approval status',
  },
};

export const statusMeta = {
  draft: {
    label: 'Draft',
    className: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200',
  },
  pending_review: {
    label: 'Pending Review',
    className: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200',
  },
  published: {
    label: 'Published',
    className: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200',
  },
};

export function getPermissions(user) {
  const role = user?.role;

  return {
    canCreateBlog: ['admin', 'editor', 'author'].includes(role),
    canViewAllBlogs: ['admin', 'editor'].includes(role),
    canPublishBlogs: ['admin', 'editor'].includes(role),
    canMoveBlogsToDraft: ['admin', 'editor'].includes(role),
    canDeleteBlogs: role === 'admin',
    canManageUsers: role === 'admin',
  };
}

export function canSeeBlog(user, blog) {
  const permissions = getPermissions(user);
  return permissions.canViewAllBlogs || blog.authorId === user?.id;
}

export function canSubmitBlog(user, blog) {
  return user?.role === 'author' && blog.authorId === user.id && blog.status === 'draft';
}

export function getVisibleBlogs(user, blogs) {
  const permissions = getPermissions(user);
  if (permissions.canViewAllBlogs) {
    return blogs;
  }

  return blogs.filter((blog) => blog.authorId === user?.id);
}

export function formatDate(value) {
  if (!value) {
    return 'Not set';
  }

  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(value));
}

export function findAuthor(users, authorId) {
  return users.find((user) => user.id === authorId);
}
