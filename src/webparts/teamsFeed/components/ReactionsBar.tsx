import * as React from 'react';
import { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { ActionButton } from '@fluentui/react/lib/Button';
import { Stack } from '@fluentui/react/lib/Stack';
import { IReactionsBarProps, REACTION_EMOJIS } from './models/types';
import styles from './ReactionsBar.module.scss';
import * as strings from 'TeamsFeedWebPartStrings';
import { getUniqueEmojis, findUserReaction } from '../../../helpers/utilityHelpers';

const ReactionsBar: React.FC<IReactionsBarProps> = ({
  reactions,
  currentUserId,
  onReactionClick,
  onCommentClick,
  commentCount
}) => {
  const [showReactionPicker, setShowReactionPicker] = useState(false);
  const reactionPickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent): void => {
      if (reactionPickerRef.current && !reactionPickerRef.current.contains(event.target as Node)) {
        setShowReactionPicker(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Memoized callback for reaction click
  const handleReactionClick = useCallback((emoji: string): void => {
    onReactionClick(emoji);
    setShowReactionPicker(false);
  }, [onReactionClick]);

  // Memoized callback for toggle reaction picker
  const toggleReactionPicker = useCallback(() => {
    setShowReactionPicker(prev => !prev);
  }, []);

  // Memoized calculations to avoid re-computation
  const userReaction = useMemo(() => findUserReaction(reactions, currentUserId), [reactions, currentUserId]);
  const uniqueEmojis = useMemo(() => getUniqueEmojis(reactions, 3), [reactions]);
  const totalReactions = useMemo(() => reactions.length, [reactions.length]);

  return (
    <div className={styles.reactionsBar}>
      <div className={styles.reactionsSummary}>
        {totalReactions > 0 && (
          <div className={styles.reactionIcons}>
            {uniqueEmojis.map(emoji => (
              <span key={emoji} className={styles.reactionIcon}>{emoji}</span>
            ))}
            <span className={styles.reactionCount}>{totalReactions}</span>
          </div>
        )}
      </div>

      <div className={styles.actionsBar}>
        <div className={styles.reactionButtonWrapper} ref={reactionPickerRef}>
          <ActionButton
            className={`${styles.actionButton} ${userReaction ? styles.reacted : ''}`}
            onClick={toggleReactionPicker}
            iconProps={{ iconName: userReaction ? undefined : 'Like' }}
          >
            {userReaction ? <span className={styles.reactionEmoji}>{userReaction}</span> : strings.ReactButton}
          </ActionButton>

          {showReactionPicker && (
            <div className={styles.reactionPicker}>
              <Stack horizontal tokens={{ childrenGap: 8 }}>
                {REACTION_EMOJIS.map(emoji => (
                  <button
                    key={emoji}
                    className={`${styles.reactionOption} ${userReaction === emoji ? styles.selected : ''}`}
                    onClick={() => handleReactionClick(emoji)}
                  >
                    <span className={styles.reactionEmoji}>{emoji}</span>
                  </button>
                ))}
              </Stack>
            </div>
          )}
        </div>

        <ActionButton className={styles.actionButton} iconProps={{ iconName: 'Comment' }} onClick={onCommentClick}>
          {strings.CommentButton} ({commentCount})
        </ActionButton>
      </div>
    </div>
  );
};

export default React.memo(ReactionsBar);
