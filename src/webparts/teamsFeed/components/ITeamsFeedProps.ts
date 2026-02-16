export interface ITeamsFeedProps {
  graphClient: any;
  userDisplayName: string;
  userId?: string;
  teamId?: string;
  channelId?: string;
  hasTeamsContext: boolean;
  isDarkTheme: boolean;
  environmentMessage: string;
}
