import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import { useEffect } from "react";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

const TiptapEditor = ({ value, onChange }: Props) => {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: "Write description...",
      }),
    ],

    content: value,

    editorProps: {
      attributes: {
        class:
          "min-h-[250px] rounded-b-xl border border-t-0 p-4 outline-none",
      },
    },

    onUpdate({ editor }) {
      onChange(editor.getHTML());
    },
  });

  useEffect(() => {
    if (
      editor &&
      editor.getHTML() !== value
    ) {
      editor.commands.setContent(value);
    }
  }, [value, editor]);

  if (!editor) return null;

  return (
    <div className="overflow-hidden rounded-xl border">

      <div className="flex gap-2 border-b bg-slate-50 p-2">

        <button
          type="button"
          onClick={() =>
            editor.chain().focus().toggleBold().run()
          }
          className={`rounded px-3 py-1 ${
            editor.isActive("bold")
              ? "bg-emerald-600 text-white"
              : "bg-white"
          }`}
        >
          B
        </button>

        <button
          type="button"
          onClick={() =>
            editor.chain().focus().toggleItalic().run()
          }
          className={`rounded px-3 py-1 ${
            editor.isActive("italic")
              ? "bg-emerald-600 text-white"
              : "bg-white"
          }`}
        >
          I
        </button>

        <button
          type="button"
          onClick={() =>
            editor
              .chain()
              .focus()
              .toggleBulletList()
              .run()
          }
          className="rounded bg-white px-3 py-1"
        >
          • List
        </button>

        <button
          type="button"
          onClick={() =>
            editor
              .chain()
              .focus()
              .toggleOrderedList()
              .run()
          }
          className="rounded bg-white px-3 py-1"
        >
          1. List
        </button>

      </div>

      <EditorContent editor={editor} />

    </div>
  );
};

export default TiptapEditor;