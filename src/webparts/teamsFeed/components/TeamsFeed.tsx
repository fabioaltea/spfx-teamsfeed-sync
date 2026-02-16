import * as React from 'react';
import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import styles from './TeamsFeed.module.scss';
import type { ITeamsFeedProps } from './ITeamsFeedProps';
import Feed from './Feed';
import { IPost } from './models/types';
import { MessageBar, MessageBarType } from '@fluentui/react/lib/MessageBar';
import { Spinner, SpinnerSize } from '@fluentui/react/lib/Spinner';
import * as strings from 'TeamsFeedWebPartStrings';
import { formatError, generateId, mapReactions } from '../../../helpers/utilityHelpers';

// Mock data - defined outside component to prevent recreation
const getMockPosts = (): IPost[] => [
  {
    id: '1',
    author: {
      name: 'Mario Rossi',
      avatar: 'https://via.placeholder.com/48/0078d4/ffffff',
      jobTitle: 'Software Engineer'
    },
    content: 'Benvenuto in SPFx Teams Feed! 🚀\n\nConfigura Team e Canale nel Property Pane per connetterti a Microsoft Teams e sincronizzare i messaggi.',
    timestamp: new Date(Date.now() - 3600000 * 2),
    reactions: [
      { id: 'r1', type: '👍', userId: 'user2', userName: 'Laura Bianchi' }
    ],
    comments: []
  }
];

const TeamsFeed: React.FC<ITeamsFeedProps> = (props) => {
  const { userDisplayName, graphClient, teamId, channelId, userId } = props;
  const currentUserId = userId || 'currentUser';

  const [posts, setPosts] = useState<IPost[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isUsingMockData, setIsUsingMockData] = useState<boolean>(true);
  const isMountedRef = useRef(true);

  // Memoized helper to set state only if component is mounted
  const setIfMounted = useCallback((callback: () => void): void => {
    if (isMountedRef.current) {
      callback();
    }
  }, []);

  // Memoized function to convert Teams message to post
  const convertTeamsMessageToPost = useCallback(async (message: Record<string, unknown>): Promise<IPost> => {
    // Get replies as comments (prefer expanded replies)
    let replies: Record<string, unknown>[] = Array.isArray(message.replies) ? message.replies : [];

    if (replies.length === 0) {
      try {
        replies = await graphClient.getMessageReplies(teamId, channelId, message.id as string);
      } catch {
        console.log('No replies for message:', message.id);
      }
    }

    const comments = replies.map((reply) => ({
      id: reply.id as string,
      author: {
        name: ((reply.from as Record<string, unknown>)?.user as Record<string, unknown>)?.displayName as string || 'Unknown',
      },
      content: (reply.body as Record<string, unknown>)?.content as string || '',
      timestamp: new Date(reply.createdDateTime as string)
    }));

    return {
      id: message.id as string,
      author: {
        name: ((message.from as Record<string, unknown>)?.user as Record<string, unknown>)?.displayName as string || 'Unknown',
        jobTitle: ''
      },
      content: (message.body as Record<string, unknown>)?.content as string || '',
      timestamp: new Date(message.createdDateTime as string),
      reactions: mapReactions(message.reactions as unknown[] || []),
      comments: comments
    };
  }, [graphClient, teamId, channelId]);

  // Memoized function to load Teams messages
  const loadTeamsMessages = useCallback(async (): Promise<void> => {
    setIfMounted(() => {
      setIsLoading(true);
      setError(null);
      setIsUsingMockData(false);
    });
    
    try {
      const messages = await graphClient.getChannelMessages(teamId, channelId);
      const convertedPosts = await Promise.all(
        messages.map((msg: Record<string, unknown>) => convertTeamsMessageToPost(msg))
      );
      setIfMounted(() => setPosts(convertedPosts));
    } catch (err: unknown) {
      console.error('Error loading Teams messages:', formatError(err));
      setIfMounted(() => {
        setError(strings.ErrorLoadingMessages);
        setIsUsingMockData(true);
        setPosts(getMockPosts());
      });
    } finally {
      setIfMounted(() => setIsLoading(false));
    }
  }, [graphClient, teamId, channelId, setIfMounted, convertTeamsMessageToPost]);

  // Load messages from Teams channel
  useEffect(() => {
    isMountedRef.current = true;
    const fetchMessages = async (): Promise<void> => {
      if (teamId && channelId && graphClient) {
        await loadTeamsMessages();
      } else {
        // Use mock data if no team/channel selected
        setIfMounted(() => {
          setIsUsingMockData(true);
          setPosts(getMockPosts());
        });
      }
    };

    void fetchMessages();
    return () => {
      isMountedRef.current = false;
    };
  }, [teamId, channelId, graphClient, loadTeamsMessages, setIfMounted]);

  // Memoized handlers for post interactions
  const handlePostSubmit = useCallback(async (content: string): Promise<void> => {
    if (teamId && channelId && graphClient && !isUsingMockData) {
      // Post to Teams - content is already HTML from the RTF editor
      try {
        await graphClient.postMessageToChannel(teamId, channelId, content, 'html');
        // Reload messages
        await loadTeamsMessages();
      } catch (err) {
        console.error('Error posting to Teams:', formatError(err));
        setIfMounted(() => setError(strings.ErrorPublishingMessage));
      }
    } else {
      // Mock mode - add locally
      const newPost: IPost = {
        id: generateId(),
        author: {
          name: userDisplayName,
          jobTitle: 'Team Member'
        },
        content,
        timestamp: new Date(),
        reactions: [],
        comments: []
      };
      setIfMounted(() => setPosts([newPost, ...posts]));
    }
  }, [teamId, channelId, graphClient, isUsingMockData, loadTeamsMessages, setIfMounted, userDisplayName, posts]);

  const handleReaction = useCallback(async (postId: string, emoji: string): Promise<void> => {
    if (teamId && channelId && graphClient && !isUsingMockData) {
      const targetPost = posts.find(post => post.id === postId);
      const existingReaction = targetPost?.reactions.find(reaction => reaction.userId === currentUserId);

      try {
        if (existingReaction?.type === emoji) {
          await graphClient.unsetMessageReaction(teamId, channelId, postId, emoji);
        } else {
          await graphClient.setMessageReaction(teamId, channelId, postId, emoji);
        }

        await loadTeamsMessages();
      } catch (err) {
        console.error('Error updating reaction:', formatError(err));
        setIfMounted(() => setError(strings.ErrorUpdatingReaction));
      }

      return;
    }

    setIfMounted(() => setPosts(posts.map(post => {
      if (post.id !== postId) return post;

      const existingReactionIndex = post.reactions.findIndex(r => r.userId === currentUserId);
      const newReactions = [...post.reactions];

      if (existingReactionIndex >= 0) {
        if (newReactions[existingReactionIndex].type === emoji) {
          newReactions.splice(existingReactionIndex, 1);
        } else {
          newReactions[existingReactionIndex] = {
            ...newReactions[existingReactionIndex],
            type: emoji
          };
        }
      } else {
        newReactions.push({
          id: generateId(),
          type: emoji,
          userId: currentUserId,
          userName: userDisplayName
        });
      }

      return { ...post, reactions: newReactions };
    })));
  }, [teamId, channelId, graphClient, isUsingMockData, posts, currentUserId, loadTeamsMessages, setIfMounted, userDisplayName]);

  const handleComment = useCallback(async (postId: string, content: string): Promise<void> => {
    if (teamId && channelId && graphClient && !isUsingMockData) {
      // Reply to Teams message
      try {
        await graphClient.replyToMessage(teamId, channelId, postId, content);
        // Reload messages
        await loadTeamsMessages();
      } catch (err) {
        console.error('Error replying to Teams message:', formatError(err));
        setIfMounted(() => setError(strings.ErrorSendingComment));
      }
    } else {
      // Mock mode - add locally
      setIfMounted(() => setPosts(posts.map(post => {
        if (post.id === postId) {
          const newComment = {
            id: generateId(),
            author: {
              name: userDisplayName
            },
            content,
            timestamp: new Date()
          };
          return { ...post, comments: [...post.comments, newComment] };
        }
        return post;
      })));
    }
  }, [teamId, channelId, graphClient, isUsingMockData, posts, loadTeamsMessages, setIfMounted, userDisplayName]);

  // Memoized current user object to prevent Feed re-renders
  const currentUser = useMemo(() => ({
    name: userDisplayName,
    id: currentUserId
  }), [userDisplayName, currentUserId]);

  return (
    <section className={`${styles.teamsFeed}`}>
      {isLoading && (
        <div>
          <Spinner size={SpinnerSize.large} label={strings.LoadingMessagesLabel} />
        </div>
      )}
      
      {error && (
        <MessageBar messageBarType={MessageBarType.warning} onDismiss={() => setError(null)}>
          {error}
        </MessageBar>
      )}
      
      {isUsingMockData && !isLoading && (
        <MessageBar messageBarType={MessageBarType.info}>
          {strings.DemoModeMessage}
        </MessageBar>
      )}

      <Feed
        posts={posts}
        currentUser={currentUser}
        onPostSubmit={handlePostSubmit}
        onReaction={handleReaction}
        onComment={handleComment}
      />
    </section>
  );
};

export default TeamsFeed;