import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { sendErrorResponse, unauthorized, notFound, forbidden } from '../utils/errors';
import { checkWorkspaceMembership } from './workspaceController';

const prisma = new PrismaClient();

// Get board details with columns and cards
export const getBoard = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw unauthorized('User not authenticated');
    }

    const { id } = req.params;

    // Get board with workspace info to check membership
    const board = await prisma.board.findUnique({
      where: { id },
      include: {
        workspace: {
          select: {
            id: true,
            name: true,
          },
        },
        columns: {
          include: {
            cards: {
              include: {
                assignee: {
                  select: {
                    id: true,
                    name: true,
                    email: true,
                  },
                },
              },
              orderBy: {
                position: 'asc',
              },
            },
          },
          orderBy: {
            position: 'asc',
          },
        },
      },
    });

    if (!board) {
      throw notFound('Board not found');
    }

    // Check if user is a member of the workspace
    const isMember = await checkWorkspaceMembership(req.user.userId, board.workspace.id);
    if (!isMember) {
      throw forbidden('Access denied to this board');
    }

    res.json({
      board,
    });
  } catch (error) {
    sendErrorResponse(res, error);
  }
};

// Create new board in workspace
export const createBoard = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw unauthorized('User not authenticated');
    }

    const { id: workspaceId } = req.params;
    const { name } = req.body;

    // Check if user is a member of the workspace
    const isMember = await checkWorkspaceMembership(req.user.userId, workspaceId);
    if (!isMember) {
      throw forbidden('Access denied to this workspace');
    }

    const board = await prisma.board.create({
      data: {
        name,
        workspaceId,
      },
      include: {
        workspace: {
          select: {
            id: true,
            name: true,
          },
        },
        _count: {
          select: {
            columns: true,
          },
        },
      },
    });

    res.status(201).json({
      message: 'Board created successfully',
      board,
    });
  } catch (error) {
    sendErrorResponse(res, error);
  }
};

// Update board
export const updateBoard = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw unauthorized('User not authenticated');
    }

    const { id } = req.params;
    const { name } = req.body;

    // Get board with workspace info
    const existingBoard = await prisma.board.findUnique({
      where: { id },
      include: {
        workspace: {
          select: {
            id: true,
          },
        },
      },
    });

    if (!existingBoard) {
      throw notFound('Board not found');
    }

    // Check if user is a member of the workspace
    const isMember = await checkWorkspaceMembership(req.user.userId, existingBoard.workspace.id);
    if (!isMember) {
      throw forbidden('Access denied to this board');
    }

    const board = await prisma.board.update({
      where: { id },
      data: { name },
      include: {
        workspace: {
          select: {
            id: true,
            name: true,
          },
        },
        _count: {
          select: {
            columns: true,
          },
        },
      },
    });

    res.json({
      message: 'Board updated successfully',
      board,
    });
  } catch (error) {
    sendErrorResponse(res, error);
  }
};

// Delete board
export const deleteBoard = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw unauthorized('User not authenticated');
    }

    const { id } = req.params;

    // Get board with workspace info
    const board = await prisma.board.findUnique({
      where: { id },
      include: {
        workspace: {
          select: {
            id: true,
            ownerId: true,
          },
        },
      },
    });

    if (!board) {
      throw notFound('Board not found');
    }

    // Check if user is workspace owner or board member
    const isMember = await checkWorkspaceMembership(req.user.userId, board.workspace.id);
    const isWorkspaceOwner = board.workspace.ownerId === req.user.userId;

    if (!isMember) {
      throw forbidden('Access denied to this board');
    }

    // Only workspace owners can delete boards for now
    if (!isWorkspaceOwner) {
      throw forbidden('Only workspace owners can delete boards');
    }

    // Delete board (cascade will handle columns and cards)
    await prisma.board.delete({
      where: { id },
    });

    res.json({
      message: 'Board deleted successfully',
    });
  } catch (error) {
    sendErrorResponse(res, error);
  }
};