import React, { useState } from 'react';
import { Settings, Plus, Save, Trash2 } from 'lucide-react';
import { useAdminCMS } from '../../contexts/AdminCMSContext';
import { NavMenuCMSItem } from '../../types/admin';
import { AdminFormField } from '../../components/admin/common/AdminFormField';

export const AdminNavigationPage: React.FC = () => {
  const { navMenu, updateNavMenu, siteSettings, updateSiteSettings } = useAdminCMS();

  const [menuItems, setMenuItems] = useState<NavMenuCMSItem[]>(navMenu);
  const [footerSettings, setFooterSettings] = useState(siteSettings);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  React.useEffect(() => {
    setMenuItems(navMenu);
  }, [navMenu]);

  React.useEffect(() => {
    setFooterSettings(siteSettings);
  }, [siteSettings]);

  const handleAddNavItem = () => {
    const newItem: NavMenuCMSItem = {
      id: `nav-${Date.now()}`,
      label: 'New Page',
      path: '/new-page',
      isEnabled: true,
      order: menuItems.length + 1,
    };
    setMenuItems([...menuItems, newItem]);
  };

  const handleUpdateNav = (index: number, key: keyof NavMenuCMSItem, value: any) => {
    const updated = [...menuItems];
    updated[index] = { ...updated[index], [key]: value };
    setMenuItems(updated);
  };

  const handleDeleteNav = (index: number) => {
    setMenuItems(menuItems.filter((_, i) => i !== index));
  };

  const handleSaveAll = async () => {
    setIsSaving(true);
    setSaveError(null);
    try {
      await updateNavMenu(menuItems);
      await updateSiteSettings(footerSettings);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 4000);
    } catch (err: any) {
      setSaveError(err.message || 'Failed to save settings');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <Settings className="w-6 h-6 text-[#E50914]" /> Navigation Menu & Footer CMS
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Manage top header navigation items, badges, social links, contact info, and copyright text.
          </p>
        </div>

        <button
          onClick={handleSaveAll}
          disabled={isSaving}
          className="px-5 py-2.5 bg-[#E50914] hover:bg-red-500 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-lg shadow-red-600/30 flex items-center gap-1.5 transition-all self-start sm:self-auto cursor-pointer"
        >
          <Save className="w-4 h-4" /> {isSaving ? 'Saving...' : 'Save Navigation & Footer'}
        </button>
      </div>

      {savedSuccess && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold text-sm rounded-xl flex items-center gap-2 shadow-lg">
          ✓ Changes Saved Successfully
        </div>
      )}

      {saveError && (
        <div className="p-4 bg-red-500/10 border border-red-500/30 text-red-400 font-bold text-sm rounded-xl flex items-center gap-2">
          ✕ Error saving settings: {saveError}
        </div>
      )}

      {/* Header Navigation Menu Manager */}
      <div className="p-6 bg-[#0D0D0E] border border-white/10 rounded-2xl shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <h3 className="text-base font-bold text-white">Header Navigation Items</h3>
          <button
            onClick={handleAddNavItem}
            className="px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" /> Add Link
          </button>
        </div>

        <div className="space-y-3">
          {menuItems.map((item, idx) => (
            <div
              key={item.id}
              className="p-3.5 bg-[#141416] border border-white/10 rounded-xl grid grid-cols-1 sm:grid-cols-12 gap-3 items-center"
            >
              <div className="sm:col-span-3">
                <input
                  type="text"
                  value={item.label}
                  onChange={(e) => handleUpdateNav(idx, 'label', e.target.value)}
                  placeholder="Link Label"
                  className="w-full px-3 py-1.5 bg-[#1A1A1D] border border-white/10 rounded-lg text-xs font-bold text-white focus:outline-none"
                />
              </div>

              <div className="sm:col-span-4">
                <input
                  type="text"
                  value={item.path}
                  onChange={(e) => handleUpdateNav(idx, 'path', e.target.value)}
                  placeholder="/path"
                  className="w-full px-3 py-1.5 bg-[#1A1A1D] border border-white/10 rounded-lg text-xs text-zinc-300 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <input
                  type="text"
                  value={item.badge || ''}
                  onChange={(e) => handleUpdateNav(idx, 'badge', e.target.value)}
                  placeholder="Badge (e.g. Popular)"
                  className="w-full px-3 py-1.5 bg-[#1A1A1D] border border-white/10 rounded-lg text-[11px] text-red-400 font-semibold focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2 flex items-center gap-2">
                <label className="flex items-center gap-1.5 text-xs text-zinc-400 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={item.isEnabled}
                    onChange={(e) => handleUpdateNav(idx, 'isEnabled', e.target.checked)}
                    className="rounded border-zinc-700 bg-zinc-900 text-[#E50914] focus:ring-0"
                  />
                  Active
                </label>
              </div>

              <div className="sm:col-span-1 text-right">
                <button
                  onClick={() => handleDeleteNav(idx)}
                  className="p-1 text-zinc-500 hover:text-red-400 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Content & Social Links */}
      <div className="p-6 bg-[#0D0D0E] border border-white/10 rounded-2xl shadow-xl space-y-4">
        <h3 className="text-base font-bold text-white pb-3 border-b border-white/10">
          Footer & Association Contact Info
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AdminFormField label="Association Name">
            <input
              type="text"
              value={footerSettings.associationName}
              onChange={(e) =>
                setFooterSettings({ ...footerSettings, associationName: e.target.value })
              }
              className="w-full px-3.5 py-2 bg-[#141416] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
            />
          </AdminFormField>

          <AdminFormField label="Chief Instructor Title">
            <input
              type="text"
              value={footerSettings.chiefInstructor}
              onChange={(e) =>
                setFooterSettings({ ...footerSettings, chiefInstructor: e.target.value })
              }
              className="w-full px-3.5 py-2 bg-[#141416] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
            />
          </AdminFormField>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AdminFormField label="Contact Phone">
            <input
              type="text"
              value={footerSettings.contactPhone}
              onChange={(e) =>
                setFooterSettings({ ...footerSettings, contactPhone: e.target.value })
              }
              className="w-full px-3.5 py-2 bg-[#141416] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
            />
          </AdminFormField>

          <AdminFormField label="Contact Email">
            <input
              type="email"
              value={footerSettings.contactEmail}
              onChange={(e) =>
                setFooterSettings({ ...footerSettings, contactEmail: e.target.value })
              }
              className="w-full px-3.5 py-2 bg-[#141416] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
            />
          </AdminFormField>
        </div>

        <AdminFormField label="Main Address">
          <input
            type="text"
            value={footerSettings.mainAddress}
            onChange={(e) =>
              setFooterSettings({ ...footerSettings, mainAddress: e.target.value })
            }
            className="w-full px-3.5 py-2 bg-[#141416] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
          />
        </AdminFormField>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <AdminFormField label="Facebook Page URL">
            <input
              type="text"
              value={footerSettings.facebookUrl}
              onChange={(e) =>
                setFooterSettings({ ...footerSettings, facebookUrl: e.target.value })
              }
              className="w-full px-3.5 py-2 bg-[#141416] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
            />
          </AdminFormField>

          <AdminFormField label="Instagram Handle URL">
            <input
              type="text"
              value={footerSettings.instagramUrl}
              onChange={(e) =>
                setFooterSettings({ ...footerSettings, instagramUrl: e.target.value })
              }
              className="w-full px-3.5 py-2 bg-[#141416] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
            />
          </AdminFormField>

          <AdminFormField label="YouTube Channel URL">
            <input
              type="text"
              value={footerSettings.youtubeUrl}
              onChange={(e) =>
                setFooterSettings({ ...footerSettings, youtubeUrl: e.target.value })
              }
              className="w-full px-3.5 py-2 bg-[#141416] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
            />
          </AdminFormField>
        </div>

        <AdminFormField label="Footer Copyright Line">
          <input
            type="text"
            value={footerSettings.copyrightText}
            onChange={(e) =>
              setFooterSettings({ ...footerSettings, copyrightText: e.target.value })
            }
            className="w-full px-3.5 py-2 bg-[#141416] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
          />
        </AdminFormField>
      </div>
    </div>
  );
};
