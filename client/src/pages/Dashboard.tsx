import React from 'react';
import { Link } from 'react-router-dom';
import { useWorkspace } from '../contexts/WorkspaceContext';
import { LoadingScreen } from '../components/ui/Loading';
import Layout from '../components/layout/Layout';

const Dashboard: React.FC = () => {
  const { workspaces, boards, currentWorkspace, isLoading, error } = useWorkspace();

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <Layout>
      <div className="p-6">
        {!currentWorkspace ? (
          <div className="text-center py-20">
            <h2 className="text-2xl font-medium text-gray-900 mb-4">
              Welcome to kan.bn
            </h2>
            <p className="text-gray-600 mb-6">
              Select a workspace from the sidebar to get started, or create a new one.
            </p>
            
            {error && (
              <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md max-w-md mx-auto">
                {error}
              </div>
            )}

            {workspaces.length === 0 && (
              <div className="bg-white shadow-sm rounded-lg p-8 max-w-md mx-auto">
                <p className="text-gray-600 mb-4">You don't have any workspaces yet.</p>
                <p className="text-sm text-gray-500">
                  Use the "+ New" button in the sidebar to create your first workspace.
                </p>
              </div>
            )}
          </div>
        ) : (
          <div>
            <div className="mb-8">
              <h1 className="text-3xl font-medium text-gray-900 mb-2">
                {currentWorkspace.name}
              </h1>
              {currentWorkspace.description && (
                <p className="text-gray-600">{currentWorkspace.description}</p>
              )}
              <div className="mt-4 text-sm text-gray-500">
                {currentWorkspace._count.boards} boards • {currentWorkspace._count.members} members
              </div>
            </div>

            {error && (
              <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
                {error}
              </div>
            )}

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {boards.map((board) => (
                <Link
                  key={board.id}
                  to={`/board/${board.id}`}
                  className="bg-white shadow-sm rounded-lg p-6 hover:shadow-md transition-all duration-150 border border-gray-200 hover:border-primary-200"
                >
                  <div className="flex items-center mb-3">
                    <div className="w-4 h-4 rounded-sm bg-primary-500 mr-3"></div>
                    <h3 className="text-lg font-medium text-gray-900 truncate">
                      {board.name}
                    </h3>
                  </div>
                  {board.description && (
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {board.description}
                    </p>
                  )}
                  <div className="mt-4 text-xs text-gray-500">
                    {board._count?.columns || 0} columns
                  </div>
                </Link>
              ))}

              {boards.length === 0 && (
                <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <div className="text-gray-500">
                    <svg className="mx-auto h-12 w-12 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 4v16m8-8H4" />
                    </svg>
                    <p className="text-sm">No boards yet</p>
                    <p className="text-xs mt-1">Create your first board using the "+ Add" button in the sidebar</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Dashboard;