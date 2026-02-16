import { MSGraphClientV3 } from '@microsoft/sp-http';

export interface ITeam {
  id: string;
  displayName: string;
  description?: string;
}

export interface IChannel {
  id: string;
  displayName: string;
  description?: string;
}

export interface IChannelMessage {
  id: string;
  createdDateTime: string;
  lastModifiedDateTime?: string;
  body: {
    content: string;
    contentType: string;
  };
  from: {
    user?: {
      id: string;
      displayName: string;
    };
  };
  attachments?: any[];
  reactions?: any[];
  replies?: any[];
}

export class GraphRestHelper {
  private _context: any;
  private _reactionEmojiMap: { [key: string]: string } = {
    like: '👍',
    heart: '💘',
    laugh: '😂',
    surprised: '😮',
    sad: '😢',
    angry: '😡'
  };

  constructor(ctx: any) {
    this._context = ctx;
  }

  private async _getClient(): Promise<MSGraphClientV3> {
    return this._context.msGraphClientFactory.getClient();
  }

  public async getMyTeams(): Promise<ITeam[]> {
    try {
      const client = await this._getClient();
      const response = await client.api('/me/joinedTeams').version('v1.0').get();
      const teams = response?.value || [];
      return teams.map((team: any) => ({
        id: team.id,
        displayName: team.displayName,
        description: team.description
      }));
    } catch (error) {
      console.error('Error getting teams:', error);
      return [];
    }
  }

  public async getChannelsForTeam(teamId: string): Promise<IChannel[]> {
    try {
      const client = await this._getClient();
      const response = await client.api(`/teams/${teamId}/channels`).version('v1.0').get();
      const channels = response?.value || [];
      return channels.map((channel: any) => ({
        id: channel.id,
        displayName: channel.displayName,
        description: channel.description
      }));
    } catch (error) {
      console.error('Error getting channels:', error);
      return [];
    }
  }

  public async getChannelMessages(teamId: string, channelId: string): Promise<IChannelMessage[]> {
    try {
      const client = await this._getClient();
      let response: any;

      try {
        response = await client
          .api(`/teams/${teamId}/channels/${channelId}/messages`)
          .version('v1.0')
          .expand('replies')
          .get();
      } catch (expandError) {
        response = await client
          .api(`/teams/${teamId}/channels/${channelId}/messages`)
          .version('v1.0')
          .get();
      }

      const messages = response?.value || [];
      return messages.map((msg: any) => ({
        id: msg.id,
        createdDateTime: msg.createdDateTime,
        lastModifiedDateTime: msg.lastModifiedDateTime,
        body: msg.body,
        from: msg.from,
        attachments: msg.attachments || [],
        reactions: msg.reactions || [],
        replies: msg.replies || []
      }));
    } catch (error) {
      console.error('Error getting channel messages:', error);
      return [];
    }
  }

  public async getMessageReplies(teamId: string, channelId: string, messageId: string): Promise<any[]> {
    try {
      const client = await this._getClient();
      const response = await client
        .api(`/teams/${teamId}/channels/${channelId}/messages/${messageId}/replies`)
        .version('v1.0')
        .get();

      return response?.value || [];
    } catch (error) {
      console.error('Error getting message replies:', error);
      return [];
    }
  }

  public async postMessageToChannel(
    teamId: string,
    channelId: string,
    content: string,
    contentType: 'text' | 'html' = 'html'
  ): Promise<any> {
    try {
      const client = await this._getClient();
      const messageData = {
        body: {
          contentType: contentType,
          content: content
        }
      };

      return await client
        .api(`/teams/${teamId}/channels/${channelId}/messages`)
        .version('v1.0')
        .post(messageData);
    } catch (error) {
      console.error('Error posting message:', error);
      throw error;
    }
  }

  public async replyToMessage(
    teamId: string,
    channelId: string,
    messageId: string,
    content: string,
    contentType: 'text' | 'html' = 'html'
  ): Promise<any> {
    try {
      const client = await this._getClient();
      const replyData = {
        body: {
          contentType: contentType,
          content: content
        }
      };

      return await client
        .api(`/teams/${teamId}/channels/${channelId}/messages/${messageId}/replies`)
        .version('v1.0')
        .post(replyData);
    } catch (error) {
      console.error('Error replying to message:', error);
      throw error;
    }
  }

  public async setMessageReaction(
    teamId: string,
    channelId: string,
    messageId: string,
    reactionType: string
  ): Promise<void> {
    try {
      const client = await this._getClient();
      const normalizedReactionType = reactionType.toLowerCase();
      const reactionPayload = this._reactionEmojiMap[normalizedReactionType] || normalizedReactionType;
      await client
        .api(`/teams/${teamId}/channels/${channelId}/messages/${messageId}/setReaction`)
        .version('v1.0')
        .header('Content-Type', 'application/json')
        .post({ reactionType: reactionPayload });
    } catch (error) {
      console.error('Error setting reaction:', error);
      throw error;
    }
  }

  public async unsetMessageReaction(
    teamId: string,
    channelId: string,
    messageId: string,
    reactionType: string
  ): Promise<void> {
    try {
      const client = await this._getClient();
      const normalizedReactionType = reactionType.toLowerCase();
      const reactionPayload = this._reactionEmojiMap[normalizedReactionType] || normalizedReactionType;
      await client
        .api(`/teams/${teamId}/channels/${channelId}/messages/${messageId}/unsetReaction`)
        .version('v1.0')
        .header('Content-Type', 'application/json')
        .post({ reactionType: reactionPayload });
    } catch (error) {
      console.error('Error unsetting reaction:', error);
      throw error;
    }
  }
}
