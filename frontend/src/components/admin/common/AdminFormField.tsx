import React from 'react';

interface AdminFormFieldProps {
  label: string;
  required?: boolean;
  error?: string;
  description?: string;
  children: React.ReactNode;
}

export const AdminFormField: React.FC<AdminFormFieldProps> = ({
  label,
  required,
  error,
  description,
  children,
}) => {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-semibold text-zinc-300 tracking-wide uppercase">
          {label} {required && <span className="text-[#E50914]">*</span>}
        </label>
      </div>

      {children}

      {description && <p className="text-[11px] text-zinc-500">{description}</p>}
      {error && <p className="text-xs text-red-400 font-medium">{error}</p>}
    </div>
  );
};
