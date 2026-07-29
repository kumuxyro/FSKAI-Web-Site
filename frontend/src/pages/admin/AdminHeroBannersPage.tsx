import React, { useState } from 'react';
import { Sliders, Plus, Save, Trash2, ArrowUp, ArrowDown } from 'lucide-react';
import { useAdminCMS } from '../../contexts/AdminCMSContext';
import { HeroBannerCMSItem } from '../../types/admin';
import { ImageUploader } from '../../components/admin/common/ImageUploader';
import { AdminFormField } from '../../components/admin/common/AdminFormField';

export const AdminHeroBannersPage: React.FC = () => {
  const { heroBanners, updateHeroBanners } = useAdminCMS();
  const [banners, setBanners] = useState<HeroBannerCMSItem[]>(heroBanners);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleAddBanner = () => {
    const newBanner: HeroBannerCMSItem = {
      id: `hb-${Date.now()}`,
      title: 'SHOTOKAN MASTERY & DISCIPLINE',
      subtitle: 'Join FSKAI and train under authentic Grandmasters in traditional Karate.',
      badgeText: 'INTERNATIONAL RECOGNITION • 40 YEARS',
      ctaPrimaryText: 'Get Free Trial',
      ctaPrimaryLink: '/contact',
      bgImage: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=1920&auto=format&fit=crop',
      status: 'published',
      order: banners.length + 1,
    };
    setBanners([...banners, newBanner]);
  };

  const handleUpdate = (index: number, key: keyof HeroBannerCMSItem, value: any) => {
    const updated = [...banners];
    updated[index] = { ...updated[index], [key]: value };
    setBanners(updated);
  };

  const handleDelete = (index: number) => {
    const updated = banners.filter((_, i) => i !== index);
    setBanners(updated);
  };

  const handleSave = () => {
    updateHeroBanners(banners);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <Sliders className="w-6 h-6 text-[#E50914]" /> Hero Banners & Homepage Splash CMS
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Configure homepage hero slides, badge text, call-to-action links, and high-res background photography.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={handleAddBanner}
            className="px-3.5 py-2 bg-zinc-800 hover:bg-zinc-700 text-white font-semibold text-xs rounded-xl transition-colors flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> Add Slide
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2 bg-[#E50914] hover:bg-red-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-red-600/30 flex items-center gap-1.5 transition-all"
          >
            <Save className="w-4 h-4" /> Save Banner Config
          </button>
        </div>
      </div>

      {savedSuccess && (
        <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-semibold text-xs rounded-xl">
          ✓ Hero Banners configuration updated and saved to CMS store!
        </div>
      )}

      {/* Banner Slides List */}
      <div className="space-y-6">
        {banners.map((slide, idx) => (
          <div key={slide.id} className="p-6 bg-[#0D0D0E] border border-white/10 rounded-2xl shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="font-bold text-white text-sm">Slide #{idx + 1}</span>
              <button
                onClick={() => handleDelete(idx)}
                className="text-zinc-500 hover:text-red-400 text-xs flex items-center gap-1 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" /> Remove Slide
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <AdminFormField label="Badge Eyebrow Text">
                <input
                  type="text"
                  value={slide.badgeText}
                  onChange={(e) => handleUpdate(idx, 'badgeText', e.target.value)}
                  className="w-full px-3.5 py-2 bg-[#141416] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
                />
              </AdminFormField>

              <AdminFormField label="Publish Status">
                <select
                  value={slide.status}
                  onChange={(e) => handleUpdate(idx, 'status', e.target.value)}
                  className="w-full px-3 py-2 bg-[#141416] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </AdminFormField>
            </div>

            <AdminFormField label="Main Headline Title">
              <input
                type="text"
                value={slide.title}
                onChange={(e) => handleUpdate(idx, 'title', e.target.value)}
                className="w-full px-3.5 py-2 bg-[#141416] border border-white/10 rounded-xl text-sm font-bold text-white focus:outline-none"
              />
            </AdminFormField>

            <AdminFormField label="Subtitle Description">
              <textarea
                rows={2}
                value={slide.subtitle}
                onChange={(e) => handleUpdate(idx, 'subtitle', e.target.value)}
                className="w-full p-3 bg-[#141416] border border-white/10 rounded-xl text-xs text-white focus:outline-none resize-none"
              ></textarea>
            </AdminFormField>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <AdminFormField label="Primary CTA Button Text">
                <input
                  type="text"
                  value={slide.ctaPrimaryText}
                  onChange={(e) => handleUpdate(idx, 'ctaPrimaryText', e.target.value)}
                  className="w-full px-3.5 py-2 bg-[#141416] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
                />
              </AdminFormField>

              <AdminFormField label="Primary CTA Destination Link">
                <input
                  type="text"
                  value={slide.ctaPrimaryLink}
                  onChange={(e) => handleUpdate(idx, 'ctaPrimaryLink', e.target.value)}
                  className="w-full px-3.5 py-2 bg-[#141416] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
                />
              </AdminFormField>
            </div>

            <ImageUploader
              label="Slide Background Image"
              value={slide.bgImage}
              onChange={(url) => handleUpdate(idx, 'bgImage', url)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};
