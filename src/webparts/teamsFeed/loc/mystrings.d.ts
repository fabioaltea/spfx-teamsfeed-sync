declare interface ITeamsFeedWebPartStrings {
    
  // PostComposer
  BoldTooltip: string;
  ItalicTooltip: string;
  UnderlineTooltip: string;
  BulletListTooltip: string;
  NumberedListTooltip: string;
  PostPlaceholder: string;
  CancelButton: string;
  PublishButton: string;
  ImageAlt: string;
  
  // ReactionsBar
  ReactButton: string;
  CommentButton: string;
  
  // Feed
  EmptyStateTitle: string;
  EmptyStateMessage: string;
  
  // Post
  CommentPlaceholder: string;
  ReplyButton: string;
  
  // TeamsFeed - Errors and messages
  ErrorLoadingMessages: string;
  ErrorPublishingMessage: string;
  ErrorUpdatingReaction: string;
  ErrorSendingComment: string;
  DemoModeMessage: string;
  LoadingMessagesLabel: string;
}

declare module 'TeamsFeedWebPartStrings' {
  const strings: ITeamsFeedWebPartStrings;
  export = strings;
}
