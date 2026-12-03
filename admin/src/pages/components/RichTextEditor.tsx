import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import {
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Heading2,
  Link as LinkIcon,
  Undo2,
  Redo2,
  RemoveFormatting,
} from "lucide-react";

interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
}

type Tool = {
  label: string;
  icon: ReactNode;
  command?: string;
  value?: string;
  action?: () => void;
};

export default function RichTextEditor({
  value,
  onChange,
  placeholder = "Write your description...",
}: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const [isEmpty, setIsEmpty] = useState(!value);

  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;
    if (editor.innerHTML !== value) {
      // Existing plain-text descriptions remain readable when opened for editing.
      const looksLikeHtml = /<\/?[a-z][\s\S]*>/i.test(value || "");
      editor.innerHTML = looksLikeHtml
        ? value
        : (value || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br>");
    }
    setIsEmpty(!(editor.textContent || "").trim());
  }, [value]);

  const emitChange = () => {
    const editor = editorRef.current;
    if (!editor) return;
    setIsEmpty(!(editor.textContent || "").trim());
    onChange(editor.innerHTML);
  };

  const runCommand = (command: string, commandValue?: string) => {
    editorRef.current?.focus();
    document.execCommand(command, false, commandValue);
    emitChange();
  };

  const addLink = () => {
    const rawUrl = window.prompt("Enter link URL (https://...):");
    if (!rawUrl) return;
    const url = /^(https?:|mailto:)/i.test(rawUrl.trim())
      ? rawUrl.trim()
      : `https://${rawUrl.trim()}`;
    runCommand("createLink", url);
  };

  const tools: Tool[] = [
    { label: "Bold", icon: <Bold size={16} />, command: "bold" },
    { label: "Italic", icon: <Italic size={16} />, command: "italic" },
    { label: "Underline", icon: <Underline size={16} />, command: "underline" },
    { label: "Heading", icon: <Heading2 size={16} />, command: "formatBlock", value: "h2" },
    { label: "Bulleted list", icon: <List size={16} />, command: "insertUnorderedList" },
    { label: "Numbered list", icon: <ListOrdered size={16} />, command: "insertOrderedList" },
    { label: "Add link", icon: <LinkIcon size={16} />, action: addLink },
    { label: "Undo", icon: <Undo2 size={16} />, command: "undo" },
    { label: "Redo", icon: <Redo2 size={16} />, command: "redo" },
    { label: "Clear formatting", icon: <RemoveFormatting size={16} />, command: "removeFormat" },
  ];

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-100">
      <div className="flex flex-wrap items-center gap-1 border-b border-slate-200 bg-slate-50 p-2">
        {tools.map((tool) => (
          <button
            key={tool.label}
            type="button"
            title={tool.label}
            aria-label={tool.label}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => tool.action ? tool.action() : tool.command && runCommand(tool.command, tool.value)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition hover:bg-white hover:text-emerald-700 hover:shadow-sm"
          >
            {tool.icon}
          </button>
        ))}
      </div>
      <div className="relative">
        {isEmpty && (
          <div className="pointer-events-none absolute left-4 top-3 text-sm text-slate-400">
            {placeholder}
          </div>
        )}
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          role="textbox"
          aria-label="Product description"
          aria-multiline="true"
          onInput={emitChange}
          onBlur={emitChange}
          className="rich-text-content min-h-[220px] w-full px-4 py-3 text-sm leading-7 text-slate-700 outline-none"
        />
      </div>
      <style>{`
        .rich-text-content h1, .rich-text-content h2, .rich-text-content h3 { font-weight: 700; margin: .8rem 0 .4rem; line-height: 1.35; }
        .rich-text-content h1 { font-size: 1.5rem; }
        .rich-text-content h2 { font-size: 1.25rem; }
        .rich-text-content h3 { font-size: 1.1rem; }
        .rich-text-content p { margin: .4rem 0; }
        .rich-text-content ul { list-style: disc; padding-left: 1.5rem; margin: .5rem 0; }
        .rich-text-content ol { list-style: decimal; padding-left: 1.5rem; margin: .5rem 0; }
        .rich-text-content a { color: #047857; text-decoration: underline; }
        .rich-text-content blockquote { border-left: 3px solid #cbd5e1; margin: .75rem 0; padding-left: .75rem; color: #64748b; }
      `}</style>
    </div>
  );
}
