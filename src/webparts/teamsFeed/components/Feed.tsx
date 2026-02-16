import * as React from 'react';
import { IFeedProps } from './models/types';
import PostComposer from './PostComposer';
import Post from './Post';
import styles from './Feed.module.scss';
import * as strings from 'TeamsFeedWebPartStrings';

const Feed: React.FC<IFeedProps> = ({ posts, currentUser, onPostSubmit, onReaction, onComment }) => {
  return (
    <div className={styles.feed}>
      <PostComposer
        currentUser={currentUser}
        onPostSubmit={onPostSubmit}
      />

      <div className={styles.postsContainer}>
        {posts.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>📝</div>
            <h3>{strings.EmptyStateTitle}</h3>
            <p>{strings.EmptyStateMessage}</p>
          </div>
        ) : (
          posts.map(post => (
            <Post
              key={post.id}
              post={post}
              currentUserId={currentUser.id}
              onReaction={onReaction}
              onComment={onComment}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default React.memo(Feed);