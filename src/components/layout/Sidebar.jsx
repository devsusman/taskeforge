import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FolderKanban, 
  CheckSquare, 
  Users, 
  Settings,
  Bell,
  UserCircle,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useRole } from '../../hooks/useRole';

const Sidebar = ({ isOpen, onClose, isCollapsed, onToggleCollapse }) => {
  const { isAdmin, isManager, isMember } = useRole();
  const location = useLocation();

  const adminLinks = [
    { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/admin/projects', icon: FolderKanban, label: 'Projects' },
    { to: '/admin/users', icon: Users, label: 'Users' },
  ];

  const managerLinks = [
    { to: '/manager/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/manager/projects', icon: FolderKanban, label: 'My Projects' },
    { to: '/manager/tasks', icon: CheckSquare, label: 'Tasks' },
  ];

  const memberLinks = [
    { to: '/member/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/member/tasks', icon: CheckSquare, label: 'My Tasks' },
    { to: '/member/projects', icon: FolderKanban, label: 'My Projects' },
  ];

  const commonLinks = [
    { to: '/notifications', icon: Bell, label: 'Notifications' },
    { to: '/profile', icon: UserCircle, label: 'Profile' },
  ];

  const getLinks = () => {
    if (isAdmin) return adminLinks;
    if (isManager) return managerLinks;
    return memberLinks;
  };

  const links = getLinks();

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside 
        className={`
          fixed lg:static inset-y-0 left-0 z-50 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800
          transition-all duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          ${isCollapsed ? 'w-20' : 'w-64'}
          flex flex-col
        `}
      >
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200 dark:border-gray-800">
          {!isCollapsed && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">TF</span>
              </div>
              <span className="text-lg font-bold text-gray-900 dark:text-white">TaskForge</span>
            </div>
          )}
          <button
            onClick={onToggleCollapse}
            className="hidden lg:flex p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 ml-auto"
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => onClose?.()}
              className={({ isActive }) => `
                sidebar-link ${isActive ? 'sidebar-link-active' : 'sidebar-link-inactive'}
                ${isCollapsed ? 'justify-center' : ''}
              `}
            >
              <link.icon className={`w-5 h-5 flex-shrink-0 ${isCollapsed ? '' : 'mr-3'}`} />
              {!isCollapsed && <span>{link.label}</span>}
            </NavLink>
          ))}

          <div className="pt-4 mt-4 border-t border-gray-200 dark:border-gray-800">
            {!isCollapsed && (
              <p className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                General
              </p>
            )}
            {commonLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => onClose?.()}
                className={({ isActive }) => `
                  sidebar-link ${isActive ? 'sidebar-link-active' : 'sidebar-link-inactive'}
                  ${isCollapsed ? 'justify-center' : ''}
                `}
              >
                <link.icon className={`w-5 h-5 flex-shrink-0 ${isCollapsed ? '' : 'mr-3'}`} />
                {!isCollapsed && <span>{link.label}</span>}
              </NavLink>
            ))}
          </div>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;