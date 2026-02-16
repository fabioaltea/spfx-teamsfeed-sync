export interface IPost {
  id: string;
  author: {
    name: string;
    avatar?: string;
    jobTitle?: string;
  };
  content: string;
  timestamp: Date;
  reactions: IReaction[];
  comments: IComment[];
  imageUrl?: string;
}

export interface IReaction {
  id: string;
  type: string; // emoji direttamente dall'API
  userId: string;
  userName: string;
}

export const REACTION_EMOJIS = ['👍', '❤️', '😂', '😮', '😢', '😡'] as const;

export interface IComment {
  id: string;
  author: {
    name: string;
    avatar?: string;
  };
  content: string;
  timestamp: Date;
}

export interface IFeedProps {
  posts: IPost[];
  currentUser: {
    name: string;
    avatar?: string;
    id: string;
  };
  onPostSubmit: (content: string) => void;
  onReaction: (postId: string, emoji: string) => void;
  onComment: (postId: string, content: string) => void;
}

export interface IPostProps {
  post: IPost;
  currentUserId: string;
  onReaction: (postId: string, emoji: string) => void;
  onComment: (postId: string, content: string) => void;
}

export interface IPostComposerProps {
  currentUser: {
    name: string;
    avatar?: string;
  };
  onPostSubmit: (content: string) => void;
}

export interface IReactionsBarProps {
  reactions: IReaction[];
  currentUserId: string;
  onReactionClick: (emoji: string) => void;
  onCommentClick: () => void;
  commentCount: number;
}
