import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import Link from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import Underline from '@tiptap/extension-underline';
import { useMemo, useState } from 'react';
import { FiCheck, FiEye, FiImage, FiPenTool, FiSave, FiSend, FiUploadCloud, FiX } from 'react-icons/fi';
import EditorToolbar from '../components/EditorToolbar';
import { makeId } from '../data/db';
import { fileToDataUrl, getRandomCoverColor } from '../lib/media';
import { getPermissions } from '../lib/permissions';

export default function BlogEditorPage({ currentUser, onCreateBlog, onNavigate, showToast }) {
  const permissions = getPermissions(currentUser);
  const [mode, setMode] = useState('editor');
  const [title, setTitle] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [coverColor] = useState(() => getRandomCoverColor());
  const [content, setContent] = useState({ html: '', text: '' });

  const editor = useEditor({
    extensions: [
      StarterKit,
      Image.configure({
        inline: false,
        allowBase64: true,
      }),
      Underline,
      Link.configure({
        openOnClick: false,
        autolink: true,
        linkOnPaste: true,
      }),
      Placeholder.configure({
        placeholder: 'Write the blog body. Use headings, lists, quotes, links, and formatting from the toolbar.',
      }),
    ],
    content: '',
    onUpdate: ({ editor: activeEditor }) => {
      setContent({
        html: activeEditor.getHTML(),
        text: activeEditor.getText().trim(),
      });
    },
    editorProps: {
      attributes: {
        class:
          'blog-content rounded-b-lg bg-white text-slate-800 dark:bg-slate-900 dark:text-slate-100',
      },
    },
  });

  const previewHtml = content.html || editor?.getHTML() || '';
  const previewText = content.text || editor?.getText().trim() || '';
  const computedExcerpt = useMemo(() => excerpt.trim() || previewText.slice(0, 180), [excerpt, previewText]);

  const buildBlog = (status, html, text, summary) => {
    const now = new Date().toISOString();
    return {
      id: makeId('blog'),
      title: title.trim(),
      excerpt: summary,
      coverImage: coverImage || null,
      coverColor: coverImage ? null : coverColor,
      authorId: currentUser.id,
      status,
      contentHtml: html,
      contentText: text,
      createdAt: now,
      updatedAt: now,
      publishedAt: status === 'published' ? now : null,
      approvedBy: status === 'published' ? currentUser.id : null,
    };
  };

  const uploadCoverImage = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';

    if (!file) {
      return;
    }

    if (!file.type.startsWith('image/')) {
      showToast({
        title: 'Invalid file',
        message: 'Choose an image file for the cover.',
      });
      return;
    }

    try {
      setCoverImage(await fileToDataUrl(file));
    } catch {
      showToast({
        title: 'Image failed',
        message: 'The cover image could not be loaded.',
      });
    }
  };

  const save = async (status) => {
    const currentHtml = editor?.getHTML() || '';
    const currentText = editor?.getText().trim() || '';
    const currentExcerpt = excerpt.trim() || currentText.slice(0, 180);

    if (!title.trim() || !currentText) {
      showToast({
        title: 'Missing content',
        message: 'Add a title and blog body before saving.',
      });
      return;
    }

    await onCreateBlog(buildBlog(status, currentHtml, currentText, currentExcerpt));

    const statusLabel =
      status === 'published' ? 'published' : status === 'pending_review' ? 'sent for review' : 'saved as draft';

    showToast({
      type: 'success',
      title: 'Blog saved',
      message: `"${title.trim()}" was ${statusLabel}.`,
    });
    onNavigate('blogs');
  };

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-bold uppercase text-teal-700 dark:text-teal-300">Create Blog</p>
          <h1 className="mt-2 text-3xl font-black text-slate-950 dark:text-white">Write and preview a story</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setMode('editor')}
            className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-bold ${
              mode === 'editor'
                ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            <FiPenTool className="h-4 w-4" />
            Editor
          </button>
          <button
            type="button"
            onClick={() => setMode('preview')}
            className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-bold ${
              mode === 'preview'
                ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            <FiEye className="h-4 w-4" />
            Preview
          </button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_22rem]">
        <section className="rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="border-b border-slate-200 p-5 dark:border-slate-800">
            <label className="block text-sm font-bold text-slate-700 dark:text-slate-200" htmlFor="blog-title">
              Title
            </label>
            <input
              id="blog-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Give the blog a strong title"
              className="mt-2 w-full rounded-md border border-slate-200 bg-white px-4 py-3 text-lg font-bold text-slate-950 outline-none focus:border-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
            <label className="mt-4 block text-sm font-bold text-slate-700 dark:text-slate-200" htmlFor="blog-excerpt">
              Excerpt
            </label>
            <textarea
              id="blog-excerpt"
              value={excerpt}
              onChange={(event) => setExcerpt(event.target.value)}
              placeholder="Optional short summary for cards"
              rows={3}
              className="mt-2 w-full resize-none rounded-md border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none focus:border-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          {mode === 'editor' ? (
            <>
              <EditorToolbar
                editor={editor}
                onImageError={(message) =>
                  showToast({
                    title: 'Image failed',
                    message,
                  })
                }
              />
              <EditorContent editor={editor} />
            </>
          ) : (
            <div className="p-6 sm:p-8">
              {coverImage ? (
                <img src={coverImage} alt="" className="mb-6 h-48 w-full rounded-lg object-cover" />
              ) : (
                <div className="mb-6 h-48 rounded-lg" style={{ background: coverColor }} />
              )}
              <h2 className="text-4xl font-black leading-tight text-slate-950 dark:text-white">
                {title || 'Untitled blog'}
              </h2>
              <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-300">
                {computedExcerpt || 'Your excerpt will appear here.'}
              </p>
              <div className="blog-content mt-8" dangerouslySetInnerHTML={{ __html: previewHtml || '<p>No content yet.</p>' }} />
            </div>
          )}
        </section>

        <aside className="h-fit rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-lg font-black text-slate-950 dark:text-white">Publishing</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
            Authors can save drafts or submit for review. Admins and editors can publish immediately.
          </p>

          <div className="mt-5">
            <p className="text-sm font-bold text-slate-700 dark:text-slate-200">Cover image</p>
            <div className="mt-3 overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700">
              {coverImage ? (
                <img src={coverImage} alt="" className="h-36 w-full object-cover" />
              ) : (
                <div className="flex h-36 flex-col items-center justify-center gap-2 text-white" style={{ background: coverColor }}>
                  <FiImage className="h-7 w-7" />
                  <span className="text-sm font-bold">Default color fallback</span>
                </div>
              )}
            </div>
            <div className="mt-3 grid gap-2">
              <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-md border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">
                <FiUploadCloud className="h-4 w-4" />
                Upload Cover Image
                <input type="file" accept="image/*" onChange={uploadCoverImage} className="hidden" />
              </label>
              {coverImage ? (
                <button
                  type="button"
                  onClick={() => setCoverImage('')}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <FiX className="h-4 w-4" />
                  Remove Cover Image
                </button>
              ) : null}
            </div>
          </div>

          <div className="mt-6 grid gap-3">
            <button
              type="button"
              onClick={() => save('draft')}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <FiSave className="h-4 w-4" />
              Save Draft
            </button>
            <button
              type="button"
              onClick={() => save('pending_review')}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-teal-700 px-4 py-3 text-sm font-bold text-white hover:bg-teal-800"
            >
              <FiSend className="h-4 w-4" />
              Submit for Review
            </button>
            {permissions.canPublishBlogs ? (
              <button
                type="button"
                onClick={() => save('published')}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-slate-950 px-4 py-3 text-sm font-bold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
              >
                <FiCheck className="h-4 w-4" />
                Publish Now
              </button>
            ) : null}
          </div>
        </aside>
      </div>
    </div>
  );
}
