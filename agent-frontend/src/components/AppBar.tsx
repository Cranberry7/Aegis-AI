import React from 'react';
import { SidebarTrigger } from './ui/sidebar';
import { useAuth } from '@/hooks/useAuth';

const AppBar: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="w-full h-10 flex items-center bg-transparent z-50">
      <div className="flex items-center h-full px-4">
        {user.id && <SidebarTrigger className="cursor-pointer text-slate-400 hover:text-purple-300 transition-colors" />}
      </div>
    </div>
  );
};

export default AppBar;
