# 🚀 SPFx Teams Feed Sync

[![SPFx](https://img.shields.io/badge/SPFx-1.22.2-green.svg)](https://docs.microsoft.com/sharepoint/dev/spfx/sharepoint-framework-overview)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-17.0-blue.svg)](https://reactjs.org/)
[![Fluent UI](https://img.shields.io/badge/Fluent_UI-8.x-0078d4.svg)](https://developer.microsoft.com/fluentui)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

> A modern SharePoint Framework web part that brings Microsoft Teams channel conversations into SharePoint with a beautiful, social feed experience.

## ✨ Features

- 📬 **Real-time Teams Integration** - Sync messages from any Microsoft Teams channel
- 💬 **Rich Text Posting** - Create posts with formatting, links, and images
- 👍 **Reactions** - React to posts with emojis (like, love, laugh, etc.)
- 💭 **Comments** - Reply to posts and view threaded conversations
- 🎨 **Modern UI** - Built with Fluent UI for a native Microsoft 365 look
- ⚡ **Performance Optimized** - Advanced React patterns (memo, useCallback, useMemo)
- 🔒 **Security First** - XSS protection and content sanitization
- 🌍 **Localization Ready** - Multi-language support infrastructure
- 📱 **Responsive Design** - Works great on desktop, tablet, and mobile
- 🎭 **Demo Mode** - Works with mock data when Teams is not configured

## 🎯 Use Cases

- **Team Collaboration Hubs** - Embed team conversations in SharePoint sites
- **Internal Communication** - Display important announcements from Teams
- **Project Sites** - Keep project discussions visible in context
- **Knowledge Sharing** - Surface conversations alongside documentation
- **Cross-team Updates** - Share multiple channel feeds in a dashboard

## 📸 Screenshots

> Coming soon - Add your screenshots here!

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────┐
│          SharePoint Framework Web Part          │
├─────────────────────────────────────────────────┤
│  TeamsFeed (Container)                          │
│    ├── Feed                                     │
│    │   ├── PostComposer (Rich Text Editor)     │
│    │   └── Post (Repeater)                     │
│    │       ├── ReactionsBar                    │
│    │       └── Comments Section                │
├─────────────────────────────────────────────────┤
│  Helper Layer                                   │
│    ├── GraphRestHelper (API Integration)       │
│    ├── PnpHelper (SharePoint Utilities)        │
│    └── utilityHelpers (Shared Functions)       │
├─────────────────────────────────────────────────┤
│  Microsoft Graph API                            │
│    └── Teams Channels & Messages                │
└─────────────────────────────────────────────────┘
```

## 🚀 Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) v18.x or v20.x
- [pnpm](https://pnpm.io/) v8.x or higher
- SharePoint Online tenant
- Microsoft 365 Developer tenant (recommended)
- Admin access to configure Teams permissions

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/spfx-teamsfeed-sync.git
cd spfx-teamsfeed-sync

# Install dependencies
pnpm install

# Start development server
pnpm start
```

### Development

1. **Start the dev server**
   ```bash
   pnpm start
   ```

2. **Open SharePoint Workbench**
   - Navigate to: `https://yourtenant.sharepoint.com/_layouts/15/workbench.aspx`
   - Add the "Teams Feed" web part to the page

3. **Configure the web part**
   - Click the edit button on the web part
   - Select a Team from the dropdown
   - Select a Channel from the dropdown
   - Save your changes

### Building for Production

```bash
# Create production build
pnpm build

# Bundle assets
gulp bundle --ship

# Package solution
gulp package-solution --ship
```

The `.sppkg` file will be created in `sharepoint/solution/` folder.

### Deployment

1. Upload the `.sppkg` file to your SharePoint App Catalog
2. Deploy the solution tenant-wide (recommended) or to specific sites
3. Grant API permissions in SharePoint Admin Center:
   - Navigate to **API access** page
   - Approve the Microsoft Graph permissions:
     - `Group.Read.All`
     - `ChannelMessage.Read.All`
     - `ChannelMessage.Send`

## 🎨 Configuration

### Web Part Properties

| Property | Type | Description |
|----------|------|-------------|
| **Team ID** | string | Microsoft Teams team ID to sync from |
| **Channel ID** | string | Teams channel ID to display |
| **User Display Name** | string | Current user's display name |

### Localization

Strings are defined in `src/webparts/teamsFeed/loc/`:
- `en-us.js` - English (US) strings
- `mystrings.d.ts` - TypeScript definitions

To add a new language:
1. Create `{locale}.js` file
2. Copy strings from `en-us.js`
3. Translate values
4. Update `config/config.json` with new locale

## 🧪 Testing

```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Generate coverage report
pnpm test:coverage
```

## 🔧 Technology Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| SharePoint Framework | 1.22.2 | Development framework |
| React | 17.0.1 | UI library |
| TypeScript | 5.3 | Type safety |
| Fluent UI React | 8.x | Microsoft UI components |
| Microsoft Graph | v1.0 | Teams API integration |
| PnP JS | Latest | SharePoint utilities |
| Jest | 29.x | Testing framework |
| Gulp | 4.x | Task runner |
| Webpack | 5.x | Module bundler |

## 📁 Project Structure

```
spfx-teamsfeed-sync/
├── .github/
│   └── copilot-instructions.md   # GitHub Copilot guidelines
├── config/                        # SPFx configuration files
├── src/
│   ├── helpers/
│   │   ├── GraphRestHelper.ts    # Microsoft Graph API wrapper
│   │   ├── PnpHelper.ts          # PnP JS utilities
│   │   └── utilityHelpers.ts     # Shared utility functions
│   └── webparts/
│       └── teamsFeed/
│           ├── components/        # React components
│           │   ├── TeamsFeed.tsx  # Main container
│           │   ├── Feed.tsx       # Feed display
│           │   ├── Post.tsx       # Individual post
│           │   ├── PostComposer.tsx # Rich text editor
│           │   ├── ReactionsBar.tsx # Reactions UI
│           │   └── models/
│           │       └── types.ts   # TypeScript interfaces
│           ├── loc/               # Localization files
│           └── TeamsFeedWebPart.ts # Web part entry
├── sharepoint/                    # Generated .sppkg output
├── package.json
└── README.md
```

## 🎯 Performance Optimizations

This solution implements advanced React performance patterns:

- ✅ **React.memo()** - All components wrapped to prevent unnecessary re-renders
- ✅ **useCallback()** - All event handlers memoized for stable references
- ✅ **useMemo()** - Expensive calculations cached
- ✅ **XSS Protection** - HTML content sanitized before rendering
- ✅ **API Efficiency** - Batched operations with Promise.all
- ✅ **Stable Dependencies** - useEffect dependencies carefully managed

[Read more about performance optimizations](.github/copilot-instructions.md#react-performance-optimization)

## 🤝 Contributing

We welcome contributions! Here's how you can help:

1. **🐛 Report Issues** - Found a bug? [Open an issue](https://github.com/yourusername/spfx-teamsfeed-sync/issues)
2. **💡 Suggest Features** - Have an idea? [Start a discussion](https://github.com/yourusername/spfx-teamsfeed-sync/discussions)
3. **🔧 Submit PRs** - Want to contribute code? Check our [Contributing Guide](CONTRIBUTING.md)

### Development Workflow

```bash
# 1. Fork and clone the repository
git clone https://github.com/yourusername/spfx-teamsfeed-sync.git

# 2. Create a feature branch
git checkout -b feature/amazing-feature

# 3. Make your changes
# ... code, code, code ...

# 4. Run tests
pnpm test

# 5. Commit your changes
git commit -m 'feat: add amazing feature'

# 6. Push to your fork
git push origin feature/amazing-feature

# 7. Open a Pull Request
```

### Commit Message Convention

We follow [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` - New feature
- `fix:` - Bug fix
- `perf:` - Performance improvement
- `refactor:` - Code refactoring
- `docs:` - Documentation changes
- `test:` - Test changes
- `chore:` - Build/tooling changes

## 📝 Roadmap

- [ ] **Pagination** - Load more posts on scroll
- [ ] **Virtual Scrolling** - Optimize for 100+ posts
- [ ] **Caching** - Local storage cache for API responses
- [ ] **Real-time Updates** - WebSocket/SignalR for live updates
- [ ] **Advanced Filters** - Filter by author, date, reactions
- [ ] **Search** - Search within feed content
- [ ] **Rich Media** - Video and file attachment support
- [ ] **Mentions** - @mention users in posts
- [ ] **Accessibility** - WCAG 2.1 AA compliance
- [ ] **Dark Mode** - Theme support
- [ ] **Export** - Export conversations to PDF

## 🌟 Showcase

Using this solution? We'd love to hear about it!

- Add your organization to our [Showcase page](SHOWCASE.md)
- Share on social media with `#SPFxTeamsFeed`
- Star ⭐ this repository if you find it useful

## 📚 Resources

### Documentation
- [SharePoint Framework Documentation](https://docs.microsoft.com/sharepoint/dev/spfx/sharepoint-framework-overview)
- [Microsoft Graph API - Teams](https://docs.microsoft.com/graph/api/resources/teams-api-overview)
- [Fluent UI React Components](https://developer.microsoft.com/fluentui#/controls/web)
- [React Performance Optimization](https://react.dev/learn/render-and-commit)

### Community
- [SharePoint Developer Community](https://aka.ms/sppnp)
- [Microsoft 365 Developer Program](http://aka.ms/o365devprogram)
- [Stack Overflow - spfx tag](https://stackoverflow.com/questions/tagged/spfx)

## 🐛 Known Issues

| Issue | Status | Workaround |
|-------|--------|------------|
| Emoji rendering on older browsers | Open | Use unicode fallbacks |
| Large channel performance | Planned | Pagination coming soon |

[View all issues →](https://github.com/yourusername/spfx-teamsfeed-sync/issues)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Microsoft 365 PnP Community for inspiration and guidance
- Fluent UI team for the excellent component library
- All contributors who have helped improve this project

## 💬 Support

- 📧 Email: your.email@example.com
- 💬 Discussions: [GitHub Discussions](https://github.com/yourusername/spfx-teamsfeed-sync/discussions)
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/spfx-teamsfeed-sync/issues)
- 📖 Wiki: [Project Wiki](https://github.com/yourusername/spfx-teamsfeed-sync/wiki)

## ⚖️ Disclaimer

**THIS CODE IS PROVIDED _AS IS_ WITHOUT WARRANTY OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING ANY IMPLIED WARRANTIES OF FITNESS FOR A PARTICULAR PURPOSE, MERCHANTABILITY, OR NON-INFRINGEMENT.**

---

<p align="center">
  Made with ❤️ by the community
  <br>
  <sub>If this project helped you, please consider giving it a ⭐</sub>
</p>


> Include any additional steps as needed.

Other build commands can be listed using `heft --help`.

## Features

Description of the extension that expands upon high-level summary above.

This extension illustrates the following concepts:

- topic 1
- topic 2
- topic 3

> Notice that better pictures and documentation will increase the sample usage and the value you are providing for others. Thanks for your submissions advance.

> Share your web part with others through Microsoft 365 Patterns and Practices program to get visibility and exposure. More details on the community, open-source projects and other activities from http://aka.ms/m365pnp.

## References

- [Getting started with SharePoint Framework](https://docs.microsoft.com/sharepoint/dev/spfx/set-up-your-developer-tenant)
- [Building for Microsoft teams](https://docs.microsoft.com/sharepoint/dev/spfx/build-for-teams-overview)
- [Use Microsoft Graph in your solution](https://docs.microsoft.com/sharepoint/dev/spfx/web-parts/get-started/using-microsoft-graph-apis)
- [Publish SharePoint Framework applications to the Marketplace](https://docs.microsoft.com/sharepoint/dev/spfx/publish-to-marketplace-overview)
- [Microsoft 365 Patterns and Practices](https://aka.ms/m365pnp) - Guidance, tooling, samples and open-source controls for your Microsoft 365 development
- [Heft Documentation](https://heft.rushstack.io/)