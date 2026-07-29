import React, { useState } from 'react';
import { FileText, Save, Eye, EyeOff, ArrowUp, ArrowDown } from 'lucide-react';
import { useAdminCMS } from '../../contexts/AdminCMSContext';
import { HomepageSectionCMSItem } from '../../types/admin';

export const AdminHomepageSectionsPage: React.FC = () => {
  const { homepageSections, updateHomepageSections } = useAdminCMS();
  const [sections, setSections] = useState<HomepageSectionCMSItem[]>(homepageSections);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const toggleSection = (id: string) => {
    setSections(sections.map((s) => (s.id === id ? { ...s, isEnabled: !s.isEnabled } : s)));
  };

  const moveUp = (index: number) => {
    if (index === 0) return;
    const copy = [...sections];
    const temp = copy[index - 1];
    copy[index - 1] = copy[index];
    copy[index] = temp;
    setSections(copy);
  };

  const moveDown = (index: number) => {
    if (index === sections.length - 1) return;
    const copy = [...sections];
    const temp = copy[index + 1];
    copy[index + 1] = copy[index];
    copy[index] = temp;
    setSections(copy);
  };

  const handleSave = () => {
    const reordered = sections.map((s, idx) => ({ ...s, order: idx + 1 }));
    updateHomepageSections(reordered);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <FileText className="w-6 h-6 text-[#E50914]" /> Homepage Sections & Layout Manager
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Toggle visibility and re-order homepage content blocks (Hero, Announcements, Master Spotlight, Programs, Wall of Honor).
          </p>
        </div>

        <button
          onClick={handleSave}
          className="px-5 py-2.5 bg-[#E50914] hover:bg-red-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-red-600/30 flex items-center gap-1.5 transition-all self-start sm:self-auto"
        >
          <Save className="w-4 h-4" /> Save Section Layout
        </button>
      </div>

      {savedSuccess && (
        <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-semibold text-xs rounded-xl">
          ✓ Homepage section layout order saved successfully!
        </div>
      )}

      {/* Reorderable Section Items */}
      <div className="space-y-3">
        {sections.map((sec, idx) => (
          <div
            key={sec.id}
            className={`p-4 rounded-xl border flex items-center justify-between gap-4 transition-all ${
              sec.isEnabled
                ? 'bg-[#0D0D0E] border-white/10 text-white'
                : 'bg-[#121215]/50 border-white/5 text-zinc-500'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="w-6 h-6 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-xs font-mono font-bold text-zinc-400">
                {idx + 1}
              </span>
              <div>
                <h4 className="font-bold text-sm text-white">{sec.title}</h4>
                <p className="text-xs text-zinc-400">{sec.description}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Order Buttons */}
              <button
                disabled={idx === 0}
                onClick={() => moveUp(idx)}
                className="p-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-zinc-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                title="Move Up"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
              <button
                disabled={idx === sections.length - 1}
                onClick={() => moveDown(idx)}
                className="p-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-zinc-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                title="Move Down"
              >
                <ArrowDown className="w-4 h-4" />
              </button>

              {/* Visibility Toggle */}
              <button
                onClick={() => toggleSection(sec.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                  sec.isEnabled
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    : 'bg-zinc-800 text-zinc-400'
                }`}
              >
                {sec.isEnabled ? (
                  <>
                    <Eye className="w-3.5 h-3.5" /> Visible
                  </>
                ) : (
                  <>
                    <EyeOff className="w-3.5 h-3.5" /> Hidden
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
