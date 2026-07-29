import React, { useState } from 'react';
import { Search, Save, Globe } from 'lucide-react';
import { useAdminCMS } from '../../contexts/AdminCMSContext';
import { SEOSettingsCMS } from '../../types/admin';
import { AdminFormField } from '../../components/admin/common/AdminFormField';
import { ImageUploader } from '../../components/admin/common/ImageUploader';

export const AdminSEOPage: React.FC = () => {
  const { seoSettings, updateSEOSettings } = useAdminCMS();
  const [formData, setFormData] = useState<SEOSettingsCMS>(seoSettings);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSEOSettings(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <Search className="w-6 h-6 text-[#E50914]" /> SEO Settings & Analytics CMS
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Optimize search engine visibility, meta titles, social sharing OpenGraph previews, and analytics tracking.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="px-5 py-2.5 bg-[#E50914] hover:bg-red-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-red-600/30 flex items-center gap-1.5 transition-all self-start sm:self-auto"
        >
          <Save className="w-4 h-4" /> Save SEO Settings
        </button>
      </div>

      {savedSuccess && (
        <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-semibold text-xs rounded-xl">
          ✓ SEO settings and metadata configuration saved successfully!
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        <div className="p-6 bg-[#0D0D0E] border border-white/10 rounded-2xl shadow-xl space-y-4">
          <h3 className="text-base font-bold text-white pb-3 border-b border-white/10">
            Global Search Engine Meta Tags
          </h3>

          <AdminFormField label="Site Title Meta Tag" required>
            <input
              type="text"
              required
              value={formData.siteTitle}
              onChange={(e) => setFormData({ ...formData, siteTitle: e.target.value })}
              className="w-full px-3.5 py-2 bg-[#141416] border border-white/10 rounded-xl text-sm font-bold text-white focus:outline-none"
            />
          </AdminFormField>

          <AdminFormField label="Meta Description">
            <textarea
              rows={3}
              value={formData.metaDescription}
              onChange={(e) => setFormData({ ...formData, metaDescription: e.target.value })}
              placeholder="Concise description snippet shown on Google search results..."
              className="w-full p-3 bg-[#141416] border border-white/10 rounded-xl text-xs text-white focus:outline-none resize-none"
            ></textarea>
          </AdminFormField>

          <AdminFormField label="Target Search Keywords">
            <input
              type="text"
              value={formData.keywords}
              onChange={(e) => setFormData({ ...formData, keywords: e.target.value })}
              placeholder="e.g. Karate, Shotokan, FSKAI, Hanshi Sunil, Chennai Dojo, WKF"
              className="w-full px-3.5 py-2 bg-[#141416] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
            />
          </AdminFormField>

          <ImageUploader
            label="Social OpenGraph Preview Image (1200 x 630)"
            value={formData.ogImage}
            onChange={(url) => setFormData({ ...formData, ogImage: url })}
          />
        </div>

        <div className="p-6 bg-[#0D0D0E] border border-white/10 rounded-2xl shadow-xl space-y-4">
          <h3 className="text-base font-bold text-white pb-3 border-b border-white/10">
            Analytics & Robots Directives
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AdminFormField label="Google Analytics Measurement ID">
              <input
                type="text"
                value={formData.googleAnalyticsId}
                onChange={(e) => setFormData({ ...formData, googleAnalyticsId: e.target.value })}
                placeholder="G-XXXXXXXXXX"
                className="w-full px-3.5 py-2 bg-[#141416] border border-white/10 rounded-xl text-xs font-mono text-white focus:outline-none"
              />
            </AdminFormField>

            <AdminFormField label="Robots.txt Directives">
              <textarea
                rows={3}
                value={formData.robotsTxt}
                onChange={(e) => setFormData({ ...formData, robotsTxt: e.target.value })}
                className="w-full p-3 bg-[#141416] border border-white/10 rounded-xl text-xs font-mono text-white focus:outline-none resize-none"
              ></textarea>
            </AdminFormField>
          </div>
        </div>
      </form>
    </div>
  );
};
