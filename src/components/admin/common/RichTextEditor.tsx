import React, { useState } from 'react';
import {
  Bold,
  Italic,
  List,
  ListOrdered,
  Link as LinkIcon,
  Heading1,
  Heading2,
  Code,
  Eye,
  Edit3,
} from 'lucide-react';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  minHeight?: string;
}

export const RichTextEditor: React.FC<RichTextEditorProps> = ({
  value,
  onChange,
  placeholder = 'Write content here...',
  minHeight = 'min-h-[160px]',
}) => {
  const [activeTab, setActiveTab] = useState<'write' | 'preview'>('write');

  const insertFormat = (prefix: string, suffix: string = '') => {
    const newText = value + `${prefix}Selected Text${suffix}`;
    onChange(newText);
  };

  return (
    <div className="bg-[#18181B] border border-white/10 rounded-xl overflow-hidden focus-within:border-[#E50914] transition-colors">
      {/* Formatting Toolbar Header */}
      <div className="px-3 py-2 bg-[#202024] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => insertFormat('**', '**')}
            title="Bold"
            className="p-1.5 text-zinc-400 hover:text-white hover:bg-white/10 rounded transition-colors"
          >
            <Bold className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => insertFormat('*', '*')}
            title="Italic"
            className="p-1.5 text-zinc-400 hover:text-white hover:bg-white/10 rounded transition-colors"
          >
            <Italic className="w-4 h-4" />
          </button>
          <div className="w-px h-4 bg-white/10 mx-1"></div>
          <button
            type="button"
            onClick={() => insertFormat('# ')}
            title="Heading 1"
            className="p-1.5 text-zinc-400 hover:text-white hover:bg-white/10 rounded transition-colors"
          >
            <Heading1 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => insertFormat('## ')}
            title="Heading 2"
            className="p-1.5 text-zinc-400 hover:text-white hover:bg-white/10 rounded transition-colors"
          >
            <Heading2 className="w-4 h-4" />
          </button>
          <div className="w-px h-4 bg-white/10 mx-1"></div>
          <button
            type="button"
            onClick={() => insertFormat('- ')}
            title="Bullet List"
            className="p-1.5 text-zinc-400 hover:text-white hover:bg-white/10 rounded transition-colors"
          >
            <List className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => insertFormat('1. ')}
            title="Numbered List"
            className="p-1.5 text-zinc-400 hover:text-white hover:bg-white/10 rounded transition-colors"
          >
            <ListOrdered className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => insertFormat('[Link Title](https://example.com)')}
            title="Link"
            className="p-1.5 text-zinc-400 hover:text-white hover:bg-white/10 rounded transition-colors"
          >
            <LinkIcon className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => insertFormat('`', '`')}
            title="Inline Code"
            className="p-1.5 text-zinc-400 hover:text-white hover:bg-white/10 rounded transition-colors"
          >
            <Code className="w-4 h-4" />
          </button>
        </div>

        {/* Write / Preview Tab Switcher */}
        <div className="flex items-center gap-1 bg-[#141416] p-0.5 rounded-lg border border-white/5">
          <button
            type="button"
            onClick={() => setActiveTab('write')}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-md transition-colors ${
              activeTab === 'write' ? 'bg-[#E50914] text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Edit3 className="w-3 h-3" /> Edit
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('preview')}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-md transition-colors ${
              activeTab === 'preview' ? 'bg-[#E50914] text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Eye className="w-3 h-3" /> Preview
          </button>
        </div>
      </div>

      {/* Text Area vs Live Preview */}
      {activeTab === 'write' ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full p-4 bg-transparent text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none resize-y ${minHeight}`}
        ></textarea>
      ) : (
        <div className={`p-4 bg-[#111113] text-sm text-zinc-300 leading-relaxed ${minHeight}`}>
          {value.trim() ? (
            <div className="prose prose-invert max-w-none space-y-2 whitespace-pre-wrap">
              {value}
            </div>
          ) : (
            <span className="text-zinc-600 italic">Nothing to preview yet...</span>
          )}
        </div>
      )}
    </div>
  );
};
