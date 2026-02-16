import * as React from 'react';
import { useState, useRef, useCallback } from 'react';
import { ActionButton, IconButton } from '@fluentui/react/lib/Button';
import { Persona, PersonaSize } from '@fluentui/react/lib/Persona';
import { Stack } from '@fluentui/react/lib/Stack';
import { TooltipHost } from '@fluentui/react/lib/Tooltip';
import { IPostComposerProps } from './models/types';
import styles from './PostComposer.module.scss';
import * as strings from 'TeamsFeedWebPartStrings';

const PostComposer: React.FC<IPostComposerProps> = ({ currentUser, onPostSubmit }) => {
  const [content, setContent] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const editorRef = useRef<HTMLDivElement>(null);

  const execCommand = useCallback((command: string, value?: string): void => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
  }, []);

  const handleEditorInput = useCallback((): void => {
    if (editorRef.current) {
      setContent(editorRef.current.innerHTML);
    }
  }, []);

  const handlePaste = useCallback((e: React.ClipboardEvent<HTMLDivElement>): void => {
    const pastedText = e.clipboardData.getData('text/plain');
    
    // Check if it's a URL
    const urlRegex = /^(https?:\/\/|ftp:\/\/|ftps:\/\/|www\.)[^\s]+$/i;
    if (urlRegex.test(pastedText.trim())) {
      e.preventDefault();
      
      const url = pastedText.trim();
      // Check if it's an image URL
      const imageRegex = /\.(jpg|jpeg|png|gif|webp|svg|bmp)$/i;
      
      if (imageRegex.test(url)) {
        // Insert image with line breaks
        document.execCommand('insertHTML', false, `<br /><img src="${url}" alt="${strings.ImageAlt}" style="max-width: 100%; height: auto;" /><br />`);
      } else {
        // Insert link
        document.execCommand('insertHTML', false, `<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`);
      }
      
      // Update content
      if (editorRef.current) {
        setContent(editorRef.current.innerHTML);
      }
    }
  }, []);

  const handleSubmit = useCallback((): void => {
    if (content.trim()) {
      onPostSubmit(content);
      setContent('');
      if (editorRef.current) editorRef.current.innerHTML = '';
      setIsExpanded(false);
    }
  }, [content, onPostSubmit]);

  const handleCancel = useCallback((): void => {
    setContent('');
    if (editorRef.current) editorRef.current.innerHTML = '';
    setIsExpanded(false);
  }, []);

  // Memoized callback for onFocus
  const handleEditorFocus = useCallback(() => {
    setIsExpanded(true);
  }, []);

  return (
    <div className={styles.postComposer}>
      <div className={styles.composerHeader}>
        <Persona
          text={currentUser.name}
          imageUrl={currentUser.avatar}
          size={PersonaSize.size40}
        />
      </div>
      
      <div className={styles.composerBody}>
        {isExpanded && (
          <div className={styles.rtfToolbar}>
            <TooltipHost content={strings.BoldTooltip}>
              <IconButton
                iconProps={{ iconName: 'Bold' }}
                onClick={() => execCommand('bold')}
                className={styles.toolbarButton}
              />
            </TooltipHost>
            <TooltipHost content={strings.ItalicTooltip}>
              <IconButton
                iconProps={{ iconName: 'Italic' }}
                onClick={() => execCommand('italic')}
                className={styles.toolbarButton}
              />
            </TooltipHost>
            <TooltipHost content={strings.UnderlineTooltip}>
              <IconButton
                iconProps={{ iconName: 'Underline' }}
                onClick={() => execCommand('underline')}
                className={styles.toolbarButton}
              />
            </TooltipHost>
            <span className={styles.toolbarDivider} />
            <TooltipHost content={strings.BulletListTooltip}>
              <IconButton
                iconProps={{ iconName: 'BulletedList' }}
                onClick={() => execCommand('insertUnorderedList')}
                className={styles.toolbarButton}
              />
            </TooltipHost>
            <TooltipHost content={strings.NumberedListTooltip}>
              <IconButton
                iconProps={{ iconName: 'NumberedList' }}
                onClick={() => execCommand('insertOrderedList')}
                className={styles.toolbarButton}
              />
            </TooltipHost>
          </div>
        )}
        
        <div
          ref={editorRef}
          className={`${styles.contentEditor} ${isExpanded ? styles.expanded : ''}`}
          contentEditable
          onInput={handleEditorInput}
          onPaste={handlePaste}
          onFocus={handleEditorFocus}
          data-placeholder={strings.PostPlaceholder}
        />

        {isExpanded && (
          <div className={styles.expandedOptions}>
            <Stack horizontal tokens={{ childrenGap: 8 }} className={styles.composerActions}>
              
              <ActionButton
                className={styles.actionButton}
                onClick={handleCancel}
                iconProps={{ iconName: 'Cancel' }}
              >
                {strings.CancelButton}
              </ActionButton>
              <ActionButton
                className={`${styles.actionButton} ${styles.publishButton}`}
                onClick={handleSubmit}
                disabled={!content.trim()}
                iconProps={{ iconName: 'Send' }}
              >
                {strings.PublishButton}
              </ActionButton>
            </Stack>
          </div>
        )}
      </div>
    </div>
  );
};

export default React.memo(PostComposer);
