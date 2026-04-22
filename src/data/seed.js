export const seedUsers = [
  {
    id: 'user-admin',
    name: 'Avery Admin',
    email: 'avery.admin@blogchamp.local',
    role: 'admin',
    status: 'active',
    avatarColor: '#2563eb',
    joinedAt: '2025-10-02T09:30:00.000Z',
  },
  {
    id: 'user-editor',
    name: 'Eden Editor',
    email: 'eden.editor@blogchamp.local',
    role: 'editor',
    status: 'active',
    avatarColor: '#0f766e',
    joinedAt: '2025-11-12T12:10:00.000Z',
  },
  {
    id: 'user-author',
    name: 'Aria Author',
    email: 'aria.author@blogchamp.local',
    role: 'author',
    status: 'active',
    avatarColor: '#9333ea',
    joinedAt: '2025-12-04T15:45:00.000Z',
  },
  {
    id: 'user-author-2',
    name: 'Nolan Notes',
    email: 'nolan.notes@blogchamp.local',
    role: 'author',
    status: 'active',
    avatarColor: '#ea580c',
    joinedAt: '2026-01-14T10:20:00.000Z',
  },
];

export const seedBlogs = [
  {
    id: 'blog-1',
    title: 'Designing Better Editorial Workflows',
    excerpt: 'A practical look at review queues, ownership, and publishing confidence for small content teams.',
    coverImage: null,
    coverColor: '#2563eb',
    authorId: 'user-editor',
    status: 'published',
    contentHtml:
      '<h2>Editorial work needs clear handoffs</h2><p>Small teams publish faster when every draft has a visible status, a clear owner, and a review path that does not depend on side-channel messages.</p><blockquote><p>A useful workflow makes the next action obvious.</p></blockquote><p>Blog Champ keeps that path simple: authors draft, editors review, and approved posts become public only after a publish action.</p>',
    contentText:
      'Editorial work needs clear handoffs. Small teams publish faster when every draft has a visible status, a clear owner, and a review path.',
    createdAt: '2026-02-08T11:15:00.000Z',
    updatedAt: '2026-02-10T12:40:00.000Z',
    publishedAt: '2026-02-10T12:40:00.000Z',
    approvedBy: 'user-admin',
  },
  {
    id: 'blog-2',
    title: 'How Authors Can Prepare Strong Drafts',
    excerpt: 'Use structure, context, and preview checks before asking an editor to approve a post.',
    coverImage: null,
    coverColor: '#0f766e',
    authorId: 'user-author',
    status: 'pending_review',
    contentHtml:
      '<h2>Strong drafts reduce review churn</h2><p>A good draft explains its audience, opens with a useful point, and uses section headings that make the story easy to scan.</p><ul><li>Start with a concrete promise.</li><li>Break long sections into readable blocks.</li><li>Preview the final layout before submission.</li></ul>',
    contentText:
      'Strong drafts reduce review churn. A good draft explains its audience, opens with a useful point, and uses section headings.',
    createdAt: '2026-03-12T08:50:00.000Z',
    updatedAt: '2026-03-18T16:05:00.000Z',
    publishedAt: null,
    approvedBy: null,
  },
  {
    id: 'blog-3',
    title: 'Notes From a Product Launch Week',
    excerpt: 'A behind-the-scenes draft about planning content around launch milestones.',
    coverImage: null,
    coverColor: '#c2410c',
    authorId: 'user-author-2',
    status: 'draft',
    contentHtml:
      '<h2>Launch weeks need calm systems</h2><p>When product, support, and marketing updates arrive together, the blog calendar should show what is ready and what still needs approval.</p>',
    contentText:
      'Launch weeks need calm systems. When product, support, and marketing updates arrive together, the blog calendar should show what is ready.',
    createdAt: '2026-03-28T13:35:00.000Z',
    updatedAt: '2026-04-02T09:10:00.000Z',
    publishedAt: null,
    approvedBy: null,
  },
  {
    id: 'blog-4',
    title: 'Building Trust With Transparent Updates',
    excerpt: 'What readers expect from company blogs when timelines change.',
    coverImage: null,
    coverColor: '#7c3aed',
    authorId: 'user-admin',
    status: 'published',
    contentHtml:
      '<h2>Readers value plain updates</h2><p>Trust grows when teams explain what changed, why it matters, and what readers can expect next. A blog should make those updates easy to find.</p>',
    contentText:
      'Readers value plain updates. Trust grows when teams explain what changed, why it matters, and what readers can expect next.',
    createdAt: '2026-01-16T14:30:00.000Z',
    updatedAt: '2026-01-19T09:55:00.000Z',
    publishedAt: '2026-01-19T09:55:00.000Z',
    approvedBy: 'user-editor',
  },
];

export const defaultSettings = {
  theme: 'system',
  emailNotifications: true,
  contentDensity: 'comfortable',
  defaultLanding: 'home',
};
