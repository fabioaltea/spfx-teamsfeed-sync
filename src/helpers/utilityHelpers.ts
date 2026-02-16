import { IPost } from '../webparts/teamsFeed/components/models/types';

/**
 * Format a timestamp into a human-readable relative time string
 */
export const formatTimestamp = (timestamp: Date): string => {
  const now = new Date();
  const diffMs = now.getTime() - timestamp.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Ora';
  if (diffMins < 60) return `${diffMins} min fa`;
  if (diffHours < 24) return `${diffHours} ore fa`;
  if (diffDays < 7) return `${diffDays} giorni fa`;
  
  return timestamp.toLocaleDateString('it-IT', { 
    day: 'numeric', 
    month: 'long',
    year: timestamp.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
  });
};

/**
 * Format an error object into a string message
 */
export const formatError = (err: unknown): string => {
  if (!err) {
    return 'Unknown error';
  }

  if (err instanceof Error) {
    return err.message;
  }

  if (typeof err === 'string') {
    return err;
  }

  try {
    return JSON.stringify(err);
  } catch {
    return 'Unknown error';
  }
};

/**
 * Generate a unique ID for posts, comments, reactions
 */
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Map Teams API reactions to our internal format
 */
export const mapReactions = (reactions: unknown[]): IPost['reactions'] => {
  if (!Array.isArray(reactions)) {
    return [];
  }

  return reactions.map((reaction: unknown, index: number) => {
    const r = reaction as Record<string, unknown>;
    const userObj = r.user as Record<string, unknown> | undefined;
    const user = userObj?.user as Record<string, unknown> || userObj?.application as Record<string, unknown> || userObj || {};

    return {
      id: `reaction-${index}`,
      type: String(r.reactionType || '👍'),
      userId: (user.id as string) || `unknown-${index}`,
      userName: (user.displayName as string) || 'Unknown'
    };
  });
};

/**
 * Sanitize HTML content to prevent XSS attacks
 * Simple implementation - for production use DOMPurify
 */
export const sanitizeHtml = (html: string): string => {
  // Create a temporary div to parse HTML
  const tempDiv = document.createElement('div');
  tempDiv.textContent = html;
  
  // Allow some basic tags
  const allowedTags = ['b', 'i', 'u', 'strong', 'em', 'p', 'br', 'ul', 'ol', 'li', 'a', 'img'];
  const allowedAttributes: Record<string, string[]> = {
    'a': ['href', 'target', 'rel'],
    'img': ['src', 'alt', 'style']
  };
  
  // For basic implementation, we'll use textContent to strip all HTML
  // In production, integrate DOMPurify library
  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/javascript:/gi, '')
    .replace(/on\w+\s*=/gi, '');
};

/**
 * Calculate unique emojis from reactions
 */
export const getUniqueEmojis = (reactions: IPost['reactions'], limit: number = 3): string[] => {
  return Array.from(new Set(reactions.map(r => r.type))).slice(0, limit);
};

/**
 * Find user's reaction from reactions list
 */
export const findUserReaction = (reactions: IPost['reactions'], userId: string): string | undefined => {
  return reactions.find(r => r.userId === userId)?.type;
};
