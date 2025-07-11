
import React, { useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  UserCheck, 
  BookOpen, 
  GraduationCap, 
  MessageSquare,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  activeSection, 
  setActiveSection, 
  collapsed, 
  setCollapsed 
}) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'trainers', label: 'Trainers', icon: UserCheck },
    { id: 'batches', label: 'Batches', icon: GraduationCap },
    { id: 'courses', label: 'Courses', icon: BookOpen },
    { id: 'feedback', label: 'Feedback', icon: MessageSquare },
  ];

  useEffect(() => {
    // GSAP animation for sidebar items
    if (typeof window !== 'undefined') {
      import('gsap').then(({ gsap }) => {
        gsap.fromTo('.sidebar-item', 
          { x: -50, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.5, stagger: 0.1 }
        );
      });
    }
  }, [collapsed]);

  return (
    <div className={`fixed left-0 top-0 h-full bg-gray-800/90 backdrop-blur-lg border-r border-gray-700 transition-all duration-300 z-20 ${
      collapsed ? 'w-16' : 'w-64'
    }`}>
      <div className="flex items-center justify-between p-4 border-b border-gray-700">
        {!collapsed && (
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            EduAdmin
          </h1>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
        >
          {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>
      
      <nav className="mt-8">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`sidebar-item w-full flex items-center px-4 py-3 text-left hover:bg-gray-700/50 transition-all duration-200 ${
                activeSection === item.id ? 'bg-blue-600/20 border-r-2 border-blue-400' : ''
              }`}
            >
              <Icon size={20} className={activeSection === item.id ? 'text-blue-400' : 'text-gray-400'} />
              {!collapsed && (
                <span className={`ml-3 ${activeSection === item.id ? 'text-blue-400' : 'text-gray-300'}`}>
                  {item.label}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
};
