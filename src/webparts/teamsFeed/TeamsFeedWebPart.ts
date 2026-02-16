import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneTextField,
  PropertyPaneDropdown,
  IPropertyPaneDropdownOption
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import { IReadonlyTheme } from '@microsoft/sp-component-base';

import * as strings from 'TeamsFeedWebPartStrings';
import TeamsFeed from './components/TeamsFeed';
import { ITeamsFeedProps } from './components/ITeamsFeedProps';
import { GraphRestHelper } from '../../helpers/GraphRestHelper';

export interface ITeamsFeedWebPartProps {
  description: string;
  teamId: string;
  channelId?: string;
}

export default class TeamsFeedWebPart extends BaseClientSideWebPart<ITeamsFeedWebPartProps> {

  private _graph!: GraphRestHelper;
  private _teams: IPropertyPaneDropdownOption[] = [];
  private _channels: IPropertyPaneDropdownOption[] = [];
  private _isDarkTheme: boolean = false;
  private _environmentMessage: string = '';

  public render(): void {
    // Unmount any existing React component before rendering
    ReactDom.unmountComponentAtNode(this.domElement);

    const element: React.ReactElement<ITeamsFeedProps> = React.createElement(
      TeamsFeed,
      {
        graphClient: this._graph,
        userDisplayName: this.context.pageContext.user.displayName,
        userId: (this.context.pageContext.user as any).aadInfo?.userId || this.context.pageContext.user.loginName,
        teamId: this.properties.teamId,
        channelId: this.properties.channelId,
        hasTeamsContext: !!this.context.sdks.microsoftTeams,
        isDarkTheme: this._isDarkTheme,
        environmentMessage: this._environmentMessage
      }
    );

    ReactDom.render(element, this.domElement);
  }

  protected async onInit(): Promise<void> {
    this._graph = new GraphRestHelper(this.context);
    
    this._environmentMessage = this._getEnvironmentMessage();

    await super.onInit();
    
    // Load teams for property pane
    await this._loadTeams();
    
    // Load channels if team is already selected
    if (this.properties.teamId) {
      await this._loadChannels(this.properties.teamId);
    }
    
    return Promise.resolve();
  }

  private _getEnvironmentMessage(): string {
    if (!!this.context.sdks.microsoftTeams) {
      return 'Teams context';
    }
    return 'SharePoint context';
  }

  private async _loadTeams(): Promise<void> {
    try {
      const teams = await this._graph.getMyTeams();
      this._teams = teams.map(team => ({
        key: team.id,
        text: team.displayName
      }));
    } catch (error) {
      console.error('Error loading teams:', error);
      this._teams = [];
    }
  }

  private async _loadChannels(teamId: string): Promise<void> {
    try {
      const channels = await this._graph.getChannelsForTeam(teamId);
      this._channels = channels.map(channel => ({
        key: channel.id,
        text: channel.displayName
      }));
    } catch (error) {
      console.error('Error loading channels:', error);
      this._channels = [];
    }
  }

  protected async onPropertyPaneFieldChanged(propertyPath: string, oldValue: string | undefined, newValue: string | undefined): Promise<void> {
    // When team changes, load its channels and reset channel selection
    if (propertyPath === 'teamId' && newValue !== oldValue) {
      this.properties.channelId = undefined;
      this._channels = [];

      if (newValue) {
        await this._loadChannels(newValue);
      }

      // Refresh property pane to show updated channels
      this.context.propertyPane.refresh();
    }

    // Re-render component when properties change
    this.render();
  }

  protected onThemeChanged(currentTheme: IReadonlyTheme | undefined): void {
    if (!currentTheme) {
      return;
    }

    const {
      semanticColors
    } = currentTheme;

    if (semanticColors) {
      this.domElement.style.setProperty('--bodyText', semanticColors.bodyText || null);
      this.domElement.style.setProperty('--link', semanticColors.link || null);
      this.domElement.style.setProperty('--linkHovered', semanticColors.linkHovered || null);
    }
  }

  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: {
            description: "Teams Feed Configuration"
          },
          groups: [
            {
              groupName: 'Teams Configuration',
              groupFields: [
                PropertyPaneDropdown('teamId', {
                  label: 'Select Team',
                  options: this._teams,
                  selectedKey: this.properties.teamId
                }),
                PropertyPaneDropdown('channelId', {
                  label: 'Select Channel',
                  options: this._channels,
                  selectedKey: this.properties.channelId,
                  disabled: !this.properties.teamId
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
