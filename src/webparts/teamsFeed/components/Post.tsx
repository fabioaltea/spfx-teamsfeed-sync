import * as React from 'react';
import { useState, useCallback } from 'react';
import { Persona, PersonaSize } from '@fluentui/react/lib/Persona';
import { IconButton, ActionButton } from '@fluentui/react/lib/Button';
import { TextField } from '@fluentui/react/lib/TextField';
import { IPostProps } from './models/types';
import ReactionsBar from './ReactionsBar';
import styles from './Post.module.scss';
import * as strings from 'TeamsFeedWebPartStrings';
import { formatTimestamp, sanitizeHtml } from '../../../helpers/utilityHelpers';

const Post: React.FC<IPostProps> = ({ post, currentUserId, onReaction, onComment }) => {
  const [isCommentsOpen, setIsCommentsOpen] = useState(false);
  const [commentText, setCommentText] = useState('');

  const handleCommentToggle = useCallback((): void => {
    setIsCommentsOpen(prev => !prev);
  }, []);

  const handleCommentSubmit = useCallback((): void => {
    if (!commentText.trim()) {
      return;
    }

    onComment(post.id, commentText.trim());
    setCommentText('');
    setIsCommentsOpen(true);
  }, [commentText, onComment, post.id]);

  // Memoized callback for reaction click
  const handleReactionClick = useCallback((reactionType: string) => {
    onReaction(post.id, reactionType);
  }, [onReaction, post.id]);

  // Memoized callback for text field change
  const handleCommentTextChange = useCallback((_: any, newValue?: string) => {
    setCommentText(newValue || '');
  }, []);

  return (
    <div className={styles.post}>
      <div className={styles.postHeader}>
        <Persona
          text={post.author.name}
          secondaryText={post.author.jobTitle}
          imageUrl={post.author.avatar}
          size={PersonaSize.size48}
        />
        <div className={styles.postMeta}>
          <span className={styles.timestamp}>{formatTimestamp(post.timestamp)}</span>
        </div>
      </div>

      <div className={styles.postContent}>
        <div className={styles.postText} dangerouslySetInnerHTML={{ __html: sanitizeHtml(post.content) }} />
      </div>

      <ReactionsBar
        reactions={post.reactions}
        currentUserId={currentUserId}
        onReactionClick={handleReactionClick}
        onCommentClick={handleCommentToggle}
        commentCount={post.comments.length}
      />

      {isCommentsOpen && (
        <div className={styles.commentsSection}>
          {post.comments.length > 0 && (
            <div className={styles.commentsList}>
              {post.comments.map(comment => (
                <div key={comment.id} className={styles.commentItem}>
                  <div className={styles.commentAuthor}>{comment.author.name}</div>
                  <div className={styles.commentContent} dangerouslySetInnerHTML={{ __html: sanitizeHtml(comment.content) }} />
                  <div className={styles.commentMeta}>{formatTimestamp(comment.timestamp)}</div>
                </div>
              ))}
            </div>
          )}

          <div className={styles.commentComposer}>
            <TextField
              placeholder={strings.CommentPlaceholder}
              value={commentText}
              onChange={handleCommentTextChange}
              multiline
              rows={1}
              className={styles.commentInput}
              borderless
            />
            <ActionButton
              iconProps={{ iconName: 'Send' }}
              className={styles.commentSend}
              onClick={handleCommentSubmit}
              disabled={!commentText.trim()}
              title={strings.ReplyButton}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default React.memo(Post);