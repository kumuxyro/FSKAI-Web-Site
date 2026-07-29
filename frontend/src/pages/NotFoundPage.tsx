import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { ShieldAlert, Home } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6 text-center bg-[#0A0A0B]">
      <div className="max-w-md mx-auto space-y-6">
        <div className="w-16 h-16 rounded-full bg-[#C5A059]/15 border border-[#C5A059] flex items-center justify-center text-[#C5A059] mx-auto">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <h1 className="text-4xl font-serif-display font-bold text-[#FAFAFA]">404</h1>
        <h2 className="text-xl font-serif text-[#C5A059]">The Path Has Diverged</h2>
        <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
          The sanctuary page you are seeking does not exist or has been relocated within the dojo records.
        </p>
        <Link to="/">
          <Button variant="primary" iconLeft={<Home className="w-4 h-4" />}>
            Return To Main Sanctuary
          </Button>
        </Link>
      </div>
    </div>
  );
};
