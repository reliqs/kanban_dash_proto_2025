import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useWorkspace } from '../../contexts/WorkspaceContext';
import CreateWorkspaceModal from '../workspace/CreateWorkspaceModal';
import CreateBoardModal from '../board/CreateBoardModal';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { boardId } = useParams<{ boardId: string }>();
  const { workspaces, currentWorkspace, setCurrentWorkspace, boards } = useWorkspace();
  const [showCreateWorkspace, setShowCreateWorkspace] = useState(false);
  const [showCreateBoard, setShowCreateBoard] = useState(false);

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-20"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-30 lg:z-0
        w-64 bg-gray-50 border-r border-gray-200
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full pt-12">
          {/* Workspace Switcher */}
          <div className="px-4 pb-4 border-b border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                Workspaces
              </h2>
              <button
                onClick={() => setShowCreateWorkspace(true)}
                className="text-xs text-primary-600 hover:text-primary-700 font-medium"
              >
                + New
              </button>
            </div>

            <div className="space-y-1">
              {workspaces.map((workspace) => (
                <button
                  key={workspace.id}
                  onClick={() => setCurrentWorkspace(workspace)}
                  className={`
                    w-full flex items-center px-2 py-2 text-sm rounded-md text-left
                    ${currentWorkspace?.id === workspace.id
                      ? 'bg-primary-50 text-primary-700 border border-primary-200'
                      : 'text-gray-700 hover:bg-gray-100'
                    }
                  `}
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded bg-primary-500 flex items-center justify-center mr-3">
                    <span className="text-xs font-medium text-white">
                      {workspace.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="truncate font-medium">{workspace.name}</div>
                    <div className="text-xs text-gray-500">
                      {workspace._count.boards} boards
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Boards in Current Workspace */}
          {currentWorkspace && (
            <div className="flex-1 px-4 py-4 overflow-y-auto">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                  Boards
                </h3>
                <button
                  onClick={() => setShowCreateBoard(true)}
                  className="text-xs text-primary-600 hover:text-primary-700 font-medium"
                >
                  + Add
                </button>
              </div>

              <div className="space-y-1">
                <Link
                  to="/dashboard"
                  onClick={onClose}
                  className={`
                    block px-2 py-2 text-sm rounded-md
                    ${!boardId
                      ? 'bg-primary-50 text-primary-700 border border-primary-200'
                      : 'text-gray-700 hover:bg-gray-100'
                    }
                  `}
                >
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                    </svg>
                    Dashboard
                  </div>
                </Link>

                {boards.map((board) => (
                  <Link
                    key={board.id}
                    to={`/board/${board.id}`}
                    onClick={onClose}
                    className={`
                      block px-2 py-2 text-sm rounded-md
                      ${boardId === board.id
                        ? 'bg-primary-50 text-primary-700 border border-primary-200'
                        : 'text-gray-700 hover:bg-gray-100'
                      }
                    `}
                  >
                    <div className="flex items-center">
                      <div className="w-4 h-4 rounded-sm bg-primary-500 mr-2"></div>
                      <span className="truncate">{board.name}</span>
                    </div>
                  </Link>
                ))}

                {boards.length === 0 && (
                  <div className="px-2 py-4 text-xs text-gray-500 text-center">
                    No boards yet. Create your first board!
                  </div>
                )}
              </div>
            </div>
          )}

          {/* No workspace selected */}
          {!currentWorkspace && workspaces.length > 0 && (
            <div className="flex-1 px-4 py-4 flex items-center justify-center">
              <div className="text-center text-gray-500 text-sm">
                Select a workspace to view boards
              </div>
            </div>
          )}

          {/* No workspaces */}
          {workspaces.length === 0 && (
            <div className="flex-1 px-4 py-4 flex items-center justify-center">
              <div className="text-center">
                <div className="text-gray-500 text-sm mb-2">
                  No workspaces yet
                </div>
                <button
                  onClick={() => setShowCreateWorkspace(true)}
                  className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                >
                  Create your first workspace
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      <CreateWorkspaceModal
        isOpen={showCreateWorkspace}
        onClose={() => setShowCreateWorkspace(false)}
      />
      
      {currentWorkspace && (
        <CreateBoardModal
          isOpen={showCreateBoard}
          onClose={() => setShowCreateBoard(false)}
          workspaceId={currentWorkspace.id}
        />
      )}
    </>
  );
};

export default Sidebar;