import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { sendErrorResponse, unauthorized, notFound, forbidden } from '../utils/errors';

const prisma = new PrismaClient();

// Get user's workspaces
export const getUserWorkspaces = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw unauthorized('User not authenticated');
    }

    const workspaces = await prisma.workspace.findMany({
      where: {
        members: {
          some: {
            userId: req.user.userId,
          },
        },
      },
      include: {
        owner: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        members: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
        boards: {
          select: {
            id: true,
            name: true,
            createdAt: true,
            updatedAt: true,
          },
        },
        _count: {
          select: {
            boards: true,
            members: true,
          },
        },
      },
      orderBy: {
        updatedAt: 'desc',
      },
    });

    res.json({
      workspaces,
    });
  } catch (error) {
    sendErrorResponse(res, error);
  }
};

// Get workspace details
export const getWorkspace = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw unauthorized('User not authenticated');
    }

    const { id } = req.params;

    // Check if user is a member of the workspace
    const workspace = await prisma.workspace.findFirst({
      where: {
        id,
        members: {
          some: {
            userId: req.user.userId,
          },
        },
      },
      include: {
        owner: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        members: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
          orderBy: {
            createdAt: 'asc',
          },
        },
        boards: {
          include: {
            _count: {
              select: {
                columns: true,
              },
            },
          },
          orderBy: {
            updatedAt: 'desc',
          },
        },
      },
    });

    if (!workspace) {
      throw notFound('Workspace not found or access denied');
    }

    res.json({
      workspace,
    });
  } catch (error) {
    sendErrorResponse(res, error);
  }
};

// Create new workspace
export const createWorkspace = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw unauthorized('User not authenticated');
    }

    const { name } = req.body;

    // Create workspace with owner as member
    const workspace = await prisma.workspace.create({
      data: {
        name,
        ownerId: req.user.userId,
        members: {
          create: {
            userId: req.user.userId,
            role: 'OWNER',
          },
        },
      },
      include: {
        owner: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        members: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
        _count: {
          select: {
            boards: true,
            members: true,
          },
        },
      },
    });

    res.status(201).json({
      message: 'Workspace created successfully',
      workspace,
    });
  } catch (error) {
    sendErrorResponse(res, error);
  }
};

// Update workspace
export const updateWorkspace = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw unauthorized('User not authenticated');
    }

    const { id } = req.params;
    const { name } = req.body;

    // Check if user is the owner of the workspace
    const existingWorkspace = await prisma.workspace.findFirst({
      where: {
        id,
        ownerId: req.user.userId,
      },
    });

    if (!existingWorkspace) {
      throw forbidden('Only workspace owners can update workspace details');
    }

    const workspace = await prisma.workspace.update({
      where: { id },
      data: { name },
      include: {
        owner: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        members: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
        _count: {
          select: {
            boards: true,
            members: true,
          },
        },
      },
    });

    res.json({
      message: 'Workspace updated successfully',
      workspace,
    });
  } catch (error) {
    sendErrorResponse(res, error);
  }
};

// Delete workspace
export const deleteWorkspace = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw unauthorized('User not authenticated');
    }

    const { id } = req.params;

    // Check if user is the owner of the workspace
    const workspace = await prisma.workspace.findFirst({
      where: {
        id,
        ownerId: req.user.userId,
      },
    });

    if (!workspace) {
      throw forbidden('Only workspace owners can delete workspaces');
    }

    // Delete workspace (cascade will handle related records)
    await prisma.workspace.delete({
      where: { id },
    });

    res.json({
      message: 'Workspace deleted successfully',
    });
  } catch (error) {
    sendErrorResponse(res, error);
  }
};

// Add member to workspace
export const addMember = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw unauthorized('User not authenticated');
    }

    const { id } = req.params;
    const { email } = req.body;

    // Check if user is the owner of the workspace
    const workspace = await prisma.workspace.findFirst({
      where: {
        id,
        ownerId: req.user.userId,
      },
    });

    if (!workspace) {
      throw forbidden('Only workspace owners can add members');
    }

    // Find user by email
    const userToAdd = await prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        name: true,
        email: true,
      },
    });

    if (!userToAdd) {
      throw notFound('User not found with this email');
    }

    // Check if user is already a member
    const existingMember = await prisma.workspaceMember.findUnique({
      where: {
        userId_workspaceId: {
          userId: userToAdd.id,
          workspaceId: id,
        },
      },
    });

    if (existingMember) {
      return res.status(409).json({
        error: 'User is already a member of this workspace',
      });
    }

    // Add user as member
    const member = await prisma.workspaceMember.create({
      data: {
        userId: userToAdd.id,
        workspaceId: id,
        role: 'MEMBER',
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    res.status(201).json({
      message: 'Member added successfully',
      member,
    });
  } catch (error) {
    sendErrorResponse(res, error);
  }
};

// Helper function to check workspace membership
export const checkWorkspaceMembership = async (userId: string, workspaceId: string) => {
  const membership = await prisma.workspaceMember.findUnique({
    where: {
      userId_workspaceId: {
        userId,
        workspaceId,
      },
    },
  });
  return membership !== null;
};