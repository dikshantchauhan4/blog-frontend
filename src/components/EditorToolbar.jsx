import {
  FiBold,
  FiImage,
  FiItalic,
  FiLink,
  FiList,
  FiRotateCcw,
  FiType,
  FiUnderline,
} from 'react-icons/fi';
import { useRef } from 'react';
import { LuHeading1, LuHeading2, LuListOrdered, LuQuote } from 'react-icons/lu';
import { fileToDataUrl } from '../lib/media';
import Tooltip from './Tooltip';

function ToolbarButton({ label, active, onClick, icon: Icon }) {
  return (
    <Tooltip label={label}>
      <button
        type="button"
        onClick={onClick}
        className={`flex h-9 w-9 items-center justify-center rounded-md border text-sm transition ${
          active
            ? 'border-slate-950 bg-slate-950 text-white dark:border-white dark:bg-white dark:text-slate-950'
            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-950 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
        }`}
        aria-label={label}
      >
        <Icon className="h-4 w-4" />
      </button>
    </Tooltip>
  );
}

export default function EditorToolbar({ editor, onImageError }) {
  const imageInputRef = useRef(null);

  if (!editor) {
    return null;
  }

  const setLink = () => {
    const previousUrl = editor.getAttributes('link').href;
    const url = window.prompt('Paste link URL', previousUrl || 'https://');

    if (url === null) {
      return;
    }

    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }

    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
  };

  const addImage = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';

    if (!file) {
      return;
    }

    if (!file.type.startsWith('image/')) {
      onImageError?.('Choose an image file.');
      return;
    }

    try {
      const src = await fileToDataUrl(file);
      editor.chain().focus().setImage({ src, alt: file.name }).run();
    } catch {
      onImageError?.('Image could not be loaded.');
    }
  };

  return (
    <div className="flex flex-wrap gap-2 border-b border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
      <input
        ref={imageInputRef}
        type="file"
        accept="image/*"
        onChange={addImage}
        className="hidden"
        aria-label="Upload editor image"
      />
      <ToolbarButton label="Paragraph" icon={FiType} onClick={() => editor.chain().focus().setParagraph().run()} />
      <ToolbarButton
        label="Heading 1"
        icon={LuHeading1}
        active={editor.isActive('heading', { level: 1 })}
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
      />
      <ToolbarButton
        label="Heading 2"
        icon={LuHeading2}
        active={editor.isActive('heading', { level: 2 })}
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
      />
      <ToolbarButton
        label="Bold"
        icon={FiBold}
        active={editor.isActive('bold')}
        onClick={() => editor.chain().focus().toggleBold().run()}
      />
      <ToolbarButton
        label="Italic"
        icon={FiItalic}
        active={editor.isActive('italic')}
        onClick={() => editor.chain().focus().toggleItalic().run()}
      />
      <ToolbarButton
        label="Underline"
        icon={FiUnderline}
        active={editor.isActive('underline')}
        onClick={() => editor.chain().focus().toggleUnderline().run()}
      />
      <ToolbarButton
        label="Bullet list"
        icon={FiList}
        active={editor.isActive('bulletList')}
        onClick={() => editor.chain().focus().toggleBulletList().run()}
      />
      <ToolbarButton
        label="Numbered list"
        icon={LuListOrdered}
        active={editor.isActive('orderedList')}
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
      />
      <ToolbarButton
        label="Quote"
        icon={LuQuote}
        active={editor.isActive('blockquote')}
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
      />
      <ToolbarButton label="Link" icon={FiLink} active={editor.isActive('link')} onClick={setLink} />
      <ToolbarButton label="Image" icon={FiImage} onClick={() => imageInputRef.current?.click()} />
      <ToolbarButton label="Undo" icon={FiRotateCcw} onClick={() => editor.chain().focus().undo().run()} />
    </div>
  );
}
