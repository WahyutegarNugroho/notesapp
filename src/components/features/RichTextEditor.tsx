import { useEditor, EditorContent } from '@tiptap/react';
import type { Editor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import TaskList from '@tiptap/extension-task-list';
import TaskItem from '@tiptap/extension-task-item';
import Mention from '@tiptap/extension-mention';
import { Bold, Italic, List, ListOrdered, Strikethrough, Image as ImageIcon, Loader2, CheckSquare } from 'lucide-react';
import ImageExtension from '@tiptap/extension-image';
import { useStorage } from '../../hooks/useStorage';
import { useNotes } from '../../hooks/useNotes';
import { useRef, useEffect } from 'react';
import { toast } from 'sonner';
import getSuggestion from './suggestion';

function getToolbarButtonClass(isActive: boolean): string {
  return `inline-flex items-center justify-center min-h-[44px] min-w-[44px] sm:min-h-[38px] sm:min-w-[38px] rounded-lg border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A202C] dark:focus-visible:ring-[#F1F5F9] ${
    isActive
      ? 'bg-[var(--paper-accent,#B8C7FF)] text-[#1A202C] border-[#1A202C] shadow-[0_2px_0_#1A202C]'
      : 'border-transparent text-[#334155] dark:text-[#E2E8F0] hover:bg-white dark:hover:bg-[#232836] hover:border-[#1A202C]/25 dark:hover:border-[#94A3B8]/40 hover:text-[#1A202C] dark:hover:text-white'
  }`;
}

const MenuBar = ({ editor }: { editor: Editor | null }) => {
  const { uploadFile, isUploading } = useStorage();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editor) return;

    try {
      const result = await uploadFile(file, 'temp-inline-' + Date.now());
      if (result) {
        editor.chain().focus().setImage({ src: result.url }).run();
      }
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Gagal mengunggah gambar');
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  if (!editor) {
    return null;
  }

  return (
    <div
      role="toolbar"
      aria-label="Alat format teks"
      className="flex flex-wrap items-center gap-1.5 px-2.5 py-2 bg-[#F3F5F9] dark:bg-[#161A23] border-b border-[#1A202C]/15 dark:border-[#94A3B8]/25"
    >
      <button
        type="button"
        aria-label="Tebal"
        aria-pressed={editor.isActive('bold')}
        onClick={() => editor.chain().focus().toggleBold().run()}
        disabled={!editor.can().chain().focus().toggleBold().run()}
        className={getToolbarButtonClass(editor.isActive('bold'))}
        title="Tebal (Ctrl+B)"
      >
        <Bold className="w-4 h-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        aria-label="Miring"
        aria-pressed={editor.isActive('italic')}
        onClick={() => editor.chain().focus().toggleItalic().run()}
        disabled={!editor.can().chain().focus().toggleItalic().run()}
        className={getToolbarButtonClass(editor.isActive('italic'))}
        title="Miring (Ctrl+I)"
      >
        <Italic className="w-4 h-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        aria-label="Coret"
        aria-pressed={editor.isActive('strike')}
        onClick={() => editor.chain().focus().toggleStrike().run()}
        disabled={!editor.can().chain().focus().toggleStrike().run()}
        className={getToolbarButtonClass(editor.isActive('strike'))}
        title="Coret (Ctrl+Shift+X)"
      >
        <Strikethrough className="w-4 h-4" aria-hidden="true" />
      </button>

      <div className="w-px h-6 bg-[#1A202C]/15 dark:bg-[#94A3B8]/25 mx-0.5" aria-hidden="true" />

      <button
        type="button"
        aria-label="Daftar poin"
        aria-pressed={editor.isActive('bulletList')}
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        className={getToolbarButtonClass(editor.isActive('bulletList'))}
        title="Daftar (Ctrl+Shift+8)"
      >
        <List className="w-4 h-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        aria-label="Daftar angka"
        aria-pressed={editor.isActive('orderedList')}
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        className={getToolbarButtonClass(editor.isActive('orderedList'))}
        title="Daftar Angka (Ctrl+Shift+7)"
      >
        <ListOrdered className="w-4 h-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        aria-label="Daftar tugas"
        aria-pressed={editor.isActive('taskList')}
        onClick={() => editor.chain().focus().toggleTaskList().run()}
        className={getToolbarButtonClass(editor.isActive('taskList'))}
        title="Tugas"
      >
        <CheckSquare className="w-4 h-4" aria-hidden="true" />
      </button>

      <div className="w-px h-6 bg-[#1A202C]/15 dark:bg-[#94A3B8]/25 mx-0.5" aria-hidden="true" />

      <button
        type="button"
        aria-label="Sisipkan gambar"
        onClick={() => fileInputRef.current?.click()}
        disabled={isUploading}
        className="inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] sm:min-h-[38px] sm:min-w-0 sm:px-2.5 rounded-lg border border-transparent text-[#334155] dark:text-[#E2E8F0] hover:bg-white dark:hover:bg-[#232836] hover:border-[#1A202C]/25 dark:hover:border-[#94A3B8]/40 hover:text-[#1A202C] dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        title="Sisipkan Gambar"
      >
        {isUploading ? (
          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
        ) : (
          <ImageIcon className="w-4 h-4" aria-hidden="true" />
        )}
        <span className="hidden sm:inline font-sans text-xs font-semibold">
          {isUploading ? 'Mengunggah...' : 'Gambar'}
        </span>
      </button>
      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleImageUpload}
      />
    </div>
  );
};

export const RichTextEditor = ({ content, onChange }: { content: string, onChange: (val: string) => void }) => {
  const { notes } = useNotes();

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit,
      TaskList,
      TaskItem.configure({ nested: true }),
      Mention.configure({
        HTMLAttributes: {
          class: 'mention bg-[#B8C7FF]/45 text-[#1A202C] dark:text-[#F1F5F9] font-semibold px-1.5 py-0.5 rounded-md cursor-pointer',
        },
        suggestion: {
          ...getSuggestion(notes),
          char: '[',
        } as unknown as Record<string, unknown>,
        renderLabel({ node }) {
          return `[[${node.attrs.label ?? node.attrs.id}]]`;
        },
      }),
      ImageExtension.configure({
        inline: false,
        HTMLAttributes: {
          class: 'rounded-xl border border-[#1A202C]/20 dark:border-[#94A3B8]/30 my-4 max-w-full h-auto',
        },
      }),
      Placeholder.configure({
        placeholder: 'Ketik [ untuk menyisipkan catatan lain...',
        emptyEditorClass: 'is-editor-empty',
      }),
    ],
    content,
    editorProps: {
      attributes: {
        class:
          'font-sans prose prose-zinc dark:prose-invert max-w-none min-h-[190px] w-full bg-white dark:bg-[#232836] px-4 py-3.5 text-base text-[#1A202C] dark:text-[#F1F5F9] focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 resize-none leading-relaxed',
      },
    },
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  useEffect(() => {
    if (editor && !editor.isDestroyed && content) {
      if (editor.isEmpty && content !== '<p></p>') {
        editor.commands.setContent(content);
      }
    }
  }, [editor, content]);

  return (
    <div className="font-sans rounded-xl border-[1.5px] border-[#64748B] dark:border-[#64748B] focus-within:border-[#1A202C] dark:focus-within:border-[#B8C7FF] focus-within:ring-2 focus-within:ring-[#1A202C]/20 dark:focus-within:ring-[#B8C7FF]/35 overflow-hidden bg-white dark:bg-[#232836] transition-colors">
      <MenuBar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  );
};
