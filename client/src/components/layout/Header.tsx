import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useWorkspace } from '../../contexts/WorkspaceContext';

interface HeaderProps {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ isSidebarOpen, toggleSidebar }) => {
  const { user, logout } = useAuth();
  const { currentWorkspace, currentBoard } = useWorkspace();

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 h-12 flex items-center justify-between px-4">
      <div className="flex items-center space-x-4">
        <button
          onClick={toggleSidebar}
          className="lg:hidden p-1 rounded-md text-gray-500 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        
        <div className="flex items-center space-x-2">
          <h1 className="text-lg font-medium text-gray-900">kan.bn</h1>
          {currentWorkspace && (
            <>
              <span className="text-gray-400">/</span>
              <span className="text-sm text-gray-700">{currentWorkspace.name}</span>
              {currentBoard && (
                <>
                  <span className="text-gray-400">/</span>
                  <span className="text-sm text-gray-600">{currentBoard.name}</span>
                </>
              )}
            </>
          )}
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <div className="h-6 w-6 rounded-full bg-primary-500 flex items-center justify-center">
              <span className="text-xs font-medium text-white">
                {user?.name?.charAt(0)?.toUpperCase()}
              </span>
            </div>
            <span className="text-sm text-gray-700 hidden sm:block">{user?.name}</span>
          </div>
          
          <button
            onClick={logout}
            className="text-sm text-gray-500 hover:text-gray-900 transition-colors duration-150"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;