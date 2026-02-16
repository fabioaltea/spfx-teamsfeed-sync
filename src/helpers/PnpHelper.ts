import { graphfi, SPFx } from "@pnp/graph";
import "@pnp/graph/teams";
import "@pnp/graph/users";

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

export class PnpHelper {
 
    private _graph: any;

    constructor(ctx: any) {
       this._graph = graphfi().using(SPFx(ctx));
    }

    /**
     * Get all teams the current user is a member of
     */
    public async getMyTeams(): Promise<ITeam[]> {
      try {
        const teams = await this._graph.me.joinedTeams();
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

    /**
     * Get all channels for a specific team
     */
    public async getChannelsForTeam(teamId: string): Promise<IChannel[]> {
      try {
        const channels = await this._graph.teams.getById(teamId).channels();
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

    /**
     * Get messages from a specific channel
     */
    public async getChannelMessages(teamId: string, channelId: string): Promise<IChannelMessage[]> {
      try {
        const messages = await this._graph.teams
          .getById(teamId)
          .channels
          .getById(channelId)
          .messages();
        
        return messages.map((msg: any) => ({
          id: msg.id,
          createdDateTime: msg.createdDateTime,
          lastModifiedDateTime: msg.lastModifiedDateTime,
          body: msg.body,
          from: msg.from,
          attachments: msg.attachments || [],
          reactions: msg.reactions || [],
          replies: []
        }));
      } catch (error) {
        console.error('Error getting channel messages:', error);
        return [];
      }
    }

    /**
     * Get replies for a specific message
     */
    public async getMessageReplies(teamId: string, channelId: string, messageId: string): Promise<any[]> {
      try {
        const replies = await this._graph.teams
          .getById(teamId)
          .channels
          .getById(channelId)
          .messages
          .getById(messageId)
          .replies();
        
        return replies;
      } catch (error) {
        console.error('Error getting message replies:', error);
        return [];
      }
    }

    /**
     * Post a new message to a channel
     */
    public async postMessageToChannel(
      teamId: string, 
      channelId: string, 
      content: string,
      contentType: 'text' | 'html' = 'html'
    ): Promise<any> {
      try {
        const messageData = {
          body: {
            contentType: contentType,
            content: content
          }
        };

        const result = await this._graph.teams
          .getById(teamId)
          .channels
          .getById(channelId)
          .messages
          .add(messageData);
        
        return result;
      } catch (error) {
        console.error('Error posting message:', error);
        throw error;
      }
    }

    /**
     * Reply to a message in a channel
     */
    public async replyToMessage(
      teamId: string,
      channelId: string,
      messageId: string,
      content: string,
      contentType: 'text' | 'html' = 'html'
    ): Promise<any> {
      try {
        const replyData = {
          body: {
            contentType: contentType,
            content: content
          }
        };

        const result = await this._graph.teams
          .getById(teamId)
          .channels
          .getById(channelId)
          .messages
          .getById(messageId)
          .replies
          .add(replyData);
        
        return result;
      } catch (error) {
        console.error('Error replying to message:', error);
        throw error;
      }
    }

    /**
     * Get current user profile
     */
    public async getCurrentUser(): Promise<any> {
      try {
        const user = await this._graph.me();
        return user;
      } catch (error) {
        console.error('Error getting current user:', error);
        return null;
      }
    }
}