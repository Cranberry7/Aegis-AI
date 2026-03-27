import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import {
  Settings,
  LogOut,
  Upload,
  ChevronDown,
  ChevronRight,
  History,
  User,
  MessagesSquare,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { convertToKeyword } from '@/utils/global';
import { NavigationRoutes, RoleCodes } from '@/enums/global.enum';
import ConversationList from './ConversationList';
import { useSession } from '@/hooks/useSession';
import { defaultMessages } from '@/constants/chatInterface';
import { useStore } from '@/store/global';

const AppDrawer: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isTrainingOpen, setIsTrainingOpen] = useState(false);
  const [isConversationOpen, setIsConversationOpen] = useState(false);

  const { setMessages, setShouldAnimate } = useSession();
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const setLoading = useStore((state) => state.setLoading);
  const setShowSettings = useStore((state) => state.setShowSettings);

  const createNewChat = () => {
    const newParams = new URLSearchParams(searchParams);
    newParams.delete('sessionId');
    setSearchParams(newParams);

    setShouldAnimate(true);
    if (location.pathname === '/chat') {
      setLoading(false);
    } else {
      navigate('/chat');
    }
    setMessages(defaultMessages);
  };

  return (
    <Sidebar className="border-r border-white/5 bg-black/40 backdrop-blur-3xl transition-colors duration-200 flex flex-col h-screen">
      <SidebarHeader className="p-6 pb-0">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-1">
            <img
              src="/assets/sarvaha-logo.png"
              alt="Aegis Logo"
              className="w-8 h-8 object-contain drop-shadow-[0_0_15px_rgba(192,161,249,0.5)] hover:drop-shadow-[0_0_25px_rgba(192,161,249,0.8)] transition-all duration-300"
            />
            <span className="font-brand text-xl text-purple-200">Chronicles</span>
          </div>
          <p className="font-label text-[10px] uppercase tracking-widest text-slate-500">Chat History / Tools</p>
        </div>
        
        <button onClick={createNewChat} className="mb-4 w-full py-3 px-4 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3 text-purple-300 font-label text-sm uppercase tracking-widest hover:bg-white/10 transition-all duration-300 shadow-md">
          <span className="material-symbols-outlined text-sm">add</span>
          New Aegis Session
        </button>
      </SidebarHeader>

      <SidebarContent className="px-4 overflow-y-auto">
        <nav className="flex-1 space-y-2">
          {/* Admin / Training Tools */}
          {(user.role?.code === RoleCodes.ADMIN || user.role?.code === RoleCodes.SUPERADMIN) && (
            <div className="mb-4 border-b border-white/5 pb-4 space-y-1">
              <div 
                className="flex items-center gap-3 px-4 py-3 text-slate-400 font-label text-sm uppercase tracking-widest hover:bg-white/5 hover:text-purple-300 transition-colors duration-200 cursor-pointer rounded-xl"
                onClick={() => navigate(NavigationRoutes.CONVERSATIONS)}
              >
                <MessagesSquare className="h-4 w-4" />
                Conversations
              </div>
              <div 
                className="flex items-center gap-3 px-4 py-3 text-slate-400 font-label text-sm uppercase tracking-widest hover:bg-white/5 hover:text-purple-300 transition-colors duration-200 cursor-pointer rounded-xl"
                onClick={() => navigate(NavigationRoutes.USERS)}
              >
                <User className="h-4 w-4" />
                Manage Users
              </div>
            </div>
          )}

          {/* User Conversations */}
          {user.role?.code === RoleCodes.USER && (
            <div className="mb-4">
              <div 
                className="flex items-center justify-between gap-3 px-4 py-3 text-slate-400 font-label text-sm uppercase tracking-widest hover:bg-white/5 hover:text-purple-300 transition-colors duration-200 cursor-pointer rounded-xl"
                onClick={() => setIsConversationOpen(!isConversationOpen)}
              >
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-lg">history</span>
                  Recent Chats
                </div>
                {isConversationOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </div>
              {isConversationOpen && (
                <div className="pl-4 mt-1">
                  <ConversationList showFullHeight={false} />
                </div>
              )}
            </div>
          )}

          {/* Admin Training Menu */}
          {user.role?.code !== RoleCodes.USER && (
            <div className="mb-4">
              <div 
                className="flex items-center justify-between gap-3 px-4 py-3 text-slate-400 font-label text-sm uppercase tracking-widest hover:bg-white/5 hover:text-purple-300 transition-colors duration-200 cursor-pointer rounded-xl"
                onClick={() => setIsTrainingOpen(!isTrainingOpen)}
              >
                <div className="flex items-center gap-3">
                  <Upload className="h-4 w-4" />
                  Knowledge Base
                </div>
                {isTrainingOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </div>
              {isTrainingOpen && (
                <div className="pl-6 mt-1 space-y-1">
                  <div 
                    className="flex items-center gap-3 px-4 py-3 text-slate-500 font-label text-sm uppercase tracking-widest hover:bg-white/5 hover:text-purple-300 transition-colors duration-200 cursor-pointer rounded-xl"
                    onClick={() => navigate(NavigationRoutes.TRAIN)}
                  >
                    <Upload className="h-4 w-4" />
                    Train
                  </div>
                  <div 
                    className="flex items-center gap-3 px-4 py-3 text-slate-500 font-label text-sm uppercase tracking-widest hover:bg-white/5 hover:text-purple-300 transition-colors duration-200 cursor-pointer rounded-xl"
                    onClick={() => navigate(NavigationRoutes.HISTORY)}
                  >
                    <History className="h-4 w-4" />
                    History
                  </div>
                </div>
              )}
            </div>
          )}
        </nav>
      </SidebarContent>

      <SidebarFooter className="border-t border-white/5 p-4 mt-auto">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="flex items-center justify-between gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors cursor-pointer w-full group">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <Avatar className="h-8 w-8 rounded-full border border-white/10 shrink-0">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback className="bg-black text-xs text-white">
                    {convertToKeyword(user.name || RoleCodes.USER)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col min-w-0 text-left">
                  <p className="text-sm font-label text-on-surface truncate group-hover:text-purple-300 transition-colors">{user.name || 'Archivist Prime'}</p>
                  <p className="text-[10px] text-on-surface-variant uppercase tracking-tighter">{user.role?.code || 'Pro Tier'}</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-slate-500 text-sm group-hover:text-purple-300 transition-colors">settings</span>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-56 rounded-xl z-[9999] bg-black/80 backdrop-blur-xl border border-white/10 shadow-2xl p-2"
            side="right"
            align="end"
            sideOffset={16}
          >
            <DropdownMenuItem
              className="cursor-pointer gap-3 text-slate-300 font-label text-sm uppercase tracking-widest hover:bg-white/10 hover:text-purple-300 rounded-lg p-3 transition-colors"
              onClick={() => setShowSettings(true)}
            >
              <Settings className="h-4 w-4" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuItem
              className="cursor-pointer gap-3 text-error/80 font-label text-sm uppercase tracking-widest hover:bg-error/20 hover:text-error rounded-lg p-3 transition-colors"
              onClick={() => {
                setLoading(false);
                logout();
              }}
            >
              <LogOut className="h-4 w-4" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppDrawer;
