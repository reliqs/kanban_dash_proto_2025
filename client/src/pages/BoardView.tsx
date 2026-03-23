import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useWorkspace } from '../contexts/WorkspaceContext';
import Layout from '../components/layout/Layout';

const BoardView: React.FC = () => {
  const { boardId } = useParams<{ boardId: string }>();
  const { boards, currentBoard, setCurrentBoard } = useWorkspace();

  useEffect(() => {
    if (boardId && boards.length > 0) {
      const board = boards.find(b => b.id === boardId);
      if (board) {
        setCurrentBoard(board);
      }
    }
  }, [boardId, boards, setCurrentBoard]);

  return (
    <Layout>
      <div className="p-6">
        {currentBoard ? (
          <div>
            <div className="mb-8">
              <h1 className="text-3xl font-medium text-gray-900 mb-2">
                {currentBoard.name}
              </h1>
              {currentBoard.description && (
                <p className="text-gray-600">{currentBoard.description}</p>
              )}
            </div>

            <div className="text-center py-20 bg-white rounded-lg border-2 border-dashed border-gray-300">
              <div className="text-gray-500">
                <svg className="mx-auto h-16 w-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                <h2 className="text-2xl font-medium text-gray-900 mb-4">
                  Kanban Board - Coming Soon
                </h2>
                <p className="text-gray-600 mb-2">
                  The kanban board interface will be implemented in the next phase.
                </p>
                <p className="text-sm text-gray-500">
                  For now, you can manage workspaces and boards from the dashboard.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-gray-500">
              <svg className="mx-auto h-16 w-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <h2 className="text-2xl font-medium text-gray-900 mb-4">
                Board Not Found
              </h2>
              <p className="text-gray-600">
                The requested board could not be found or you don't have access to it.
              </p>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default BoardView;