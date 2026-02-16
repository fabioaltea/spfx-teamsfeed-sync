# Contributing to SPFx Teams Feed Sync

First off, thank you for considering contributing to SPFx Teams Feed Sync! 🎉

It's people like you that make this project better for everyone. Following these guidelines helps maintain a high quality codebase and ensures a smooth collaboration process.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Setup](#development-setup)
- [Pull Request Process](#pull-request-process)
- [Coding Standards](#coding-standards)
- [Testing Guidelines](#testing-guidelines)
- [Documentation](#documentation)

## 📜 Code of Conduct

This project and everyone participating in it is governed by our commitment to fostering an open and welcoming environment. We pledge to:

- Use welcoming and inclusive language
- Be respectful of differing viewpoints and experiences
- Gracefully accept constructive criticism
- Focus on what is best for the community
- Show empathy towards other community members

## 🤝 How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check the [existing issues](https://github.com/yourusername/spfx-teamsfeed-sync/issues) to avoid duplicates.

When you create a bug report, include as many details as possible:

- **Use a clear and descriptive title**
- **Describe the exact steps to reproduce the problem**
- **Provide specific examples to demonstrate the steps**
- **Describe the behavior you observed after following the steps**
- **Explain which behavior you expected to see instead and why**
- **Include screenshots or animated GIFs if applicable**
- **Include your environment details:**
  - SPFx version
  - Node.js version
  - Browser and version
  - SharePoint Online tenant version

**Bug Report Template:**
```markdown
## Description
A clear and concise description of the bug.

## Steps to Reproduce
1. Go to '...'
2. Click on '...'
3. Scroll down to '...'
4. See error

## Expected Behavior
What you expected to happen.

## Actual Behavior
What actually happened.

## Screenshots
If applicable, add screenshots.

## Environment
- SPFx Version: 1.22.2
- Node.js Version: v18.x
- Browser: Chrome 120
- OS: Windows 11
```

### Suggesting Enhancements

Enhancement suggestions are tracked as [GitHub issues](https://github.com/yourusername/spfx-teamsfeed-sync/issues).

When creating an enhancement suggestion, include:

- **Use a clear and descriptive title**
- **Provide a detailed description of the suggested enhancement**
- **Explain why this enhancement would be useful**
- **List some examples of how this feature would be used**
- **Include mockups or sketches if applicable**

**Feature Request Template:**
```markdown
## Feature Description
A clear and concise description of the feature.

## Problem It Solves
Describe the problem this feature would solve.

## Proposed Solution
Describe how you envision this feature working.

## Alternatives Considered
Describe alternative solutions you've considered.

## Additional Context
Add any other context, screenshots, or mockups.
```

### Your First Code Contribution

Unsure where to begin? You can start by looking through these issues:

- **Good First Issues** - Simple issues perfect for newcomers
- **Help Wanted** - Issues that need community assistance

### Pull Requests

1. **Fork the repository** and create your branch from `main`
2. **Make your changes** following our [coding standards](#coding-standards)
3. **Add tests** for new functionality
4. **Ensure tests pass** with `pnpm test`
5. **Update documentation** if you're changing functionality
6. **Follow the commit message convention** (see below)
7. **Submit a pull request**

## 🛠️ Development Setup

### Prerequisites

- Node.js v18.x or v20.x
- pnpm v8.x or higher
- Git
- SharePoint Online tenant

### Setup Steps

```bash
# 1. Fork and clone the repository
git clone https://github.com/yourusername/spfx-teamsfeed-sync.git
cd spfx-teamsfeed-sync

# 2. Install dependencies
pnpm install

# 3. Start development server
pnpm start

# 4. Run tests
pnpm test
```

### Project Structure

```
src/
├── helpers/              # Utility functions
│   ├── GraphRestHelper.ts
│   ├── PnpHelper.ts
│   └── utilityHelpers.ts
└── webparts/
    └── teamsFeed/
        ├── components/   # React components
        ├── loc/          # Localization
        └── TeamsFeedWebPart.ts
```

## 📝 Pull Request Process

### Before Submitting

- [ ] Code follows the project's coding standards
- [ ] All tests pass (`pnpm test`)
- [ ] New tests added for new functionality
- [ ] Documentation updated
- [ ] Commit messages follow convention
- [ ] PR description explains the changes

### PR Description Template

```markdown
## Type of Change
- [ ] Bug fix (non-breaking change which fixes an issue)
- [ ] New feature (non-breaking change which adds functionality)
- [ ] Breaking change (fix or feature that would cause existing functionality to not work as expected)
- [ ] Documentation update

## Description
Clear and concise description of what this PR does.

## Related Issue
Fixes #(issue number)

## How Has This Been Tested?
Describe the tests you ran to verify your changes.

## Screenshots (if applicable)
Add screenshots to help explain your changes.

## Checklist
- [ ] My code follows the style guidelines of this project
- [ ] I have performed a self-review of my code
- [ ] I have commented my code, particularly in hard-to-understand areas
- [ ] I have made corresponding changes to the documentation
- [ ] My changes generate no new warnings
- [ ] I have added tests that prove my fix is effective or that my feature works
- [ ] New and existing unit tests pass locally with my changes
```

### Review Process

1. **Automated Checks** - CI/CD pipeline runs tests and linting
2. **Code Review** - Maintainers review your code
3. **Feedback** - Address any requested changes
4. **Merge** - Once approved, your PR will be merged

## 🎨 Coding Standards

### TypeScript

- **Use TypeScript strict mode** - No `any` types without justification
- **Define explicit interfaces** for all props and complex objects
- **Use type guards** for runtime type checking
- **Prefer `const` over `let`** where possible

```typescript
// ✅ Good
interface IPostProps {
  post: IPost;
  currentUserId: string;
  onReaction: (postId: string, emoji: string) => void;
}

// ❌ Bad
function Component(props: any) { ... }
```

### React Components

- **Always use functional components** with hooks
- **Wrap components with React.memo()** for optimization
- **Use useCallback()** for event handlers passed as props
- **Use useMemo()** for expensive calculations

```typescript
// ✅ Good
const Post: React.FC<IPostProps> = ({ post, onReaction }) => {
  const handleClick = useCallback(() => {
    onReaction(post.id, '👍');
  }, [post.id, onReaction]);
  
  return <button onClick={handleClick}>Like</button>;
};

export default React.memo(Post);

// ❌ Bad
function Post(props) {
  return <button onClick={() => props.onReaction(props.post.id, '👍')}>Like</button>;
}
```

### File Naming

- **Components**: PascalCase (`TeamsFeed.tsx`)
- **Utilities**: camelCase (`utilityHelpers.ts`)
- **Styles**: Component.module.scss (`TeamsFeed.module.scss`)
- **Tests**: Component.test.tsx (`TeamsFeed.test.tsx`)

### Code Organization

1. Import statements (React, external libs, internal modules)
2. Interface/type definitions
3. Component constants
4. Component function
5. Export statement

```typescript
// 1. Imports
import * as React from 'react';
import { useState, useCallback } from 'react';
import { ActionButton } from '@fluentui/react/lib/Button';
import { IPostProps } from './models/types';

// 2. Interfaces (if not in separate file)
interface ILocalState {
  isOpen: boolean;
}

// 3. Constants
const DEFAULT_EMOJIS = ['👍', '❤️', '😂'];

// 4. Component
const Post: React.FC<IPostProps> = ({ post }) => {
  const [state, setState] = useState<ILocalState>({ isOpen: false });
  
  const handleClick = useCallback(() => {
    setState({ isOpen: true });
  }, []);
  
  return <div>{/* JSX */}</div>;
};

// 5. Export
export default React.memo(Post);
```

### Security

- **Always sanitize HTML** before rendering with `dangerouslySetInnerHTML`
- **Validate user input** before sending to API
- **Use HTTPS** for all external API calls
- **Never commit secrets** or API keys

```typescript
// ✅ Good
import { sanitizeHtml } from '../../../helpers/utilityHelpers';
<div dangerouslySetInnerHTML={{ __html: sanitizeHtml(content) }} />

// ❌ Bad
<div dangerouslySetInnerHTML={{ __html: content }} />
```

### Error Handling

- **Always use try-catch** for async operations
- **Provide user-friendly error messages**
- **Log errors for debugging**
- **Have fallback UI** for errors

```typescript
// ✅ Good
try {
  const data = await graphClient.getData();
  setData(data);
} catch (err) {
  console.error('Error loading data:', formatError(err));
  setError(strings.ErrorMessage);
  setData(getMockData()); // Fallback
}

// ❌ Bad
const data = await graphClient.getData();
setData(data);
```

## 🧪 Testing Guidelines

### Writing Tests

- **Test file location**: Same folder as component with `.test.tsx` suffix
- **Test coverage**: Aim for >80% coverage
- **Mock external dependencies**: Mock Graph API, SharePoint context
- **Test user interactions**: Use React Testing Library

```typescript
import { render, screen, fireEvent } from '@testing-library/react';
import Post from './Post';

describe('Post', () => {
  it('should render post content', () => {
    const mockPost = { id: '1', content: 'Hello' };
    render(<Post post={mockPost} />);
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });

  it('should call onReaction when like button clicked', () => {
    const onReaction = jest.fn();
    render(<Post post={mockPost} onReaction={onReaction} />);
    
    fireEvent.click(screen.getByText('Like'));
    expect(onReaction).toHaveBeenCalledWith('1', '👍');
  });
});
```

### Running Tests

```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run with coverage
pnpm test:coverage
```

## 📚 Documentation

### Code Comments

- **Use JSDoc** for functions and complex logic
- **Explain WHY, not WHAT** - Code should be self-explanatory
- **Keep comments up-to-date** when changing code

```typescript
/**
 * Converts a Teams API message to our internal Post format
 * Handles edge cases like missing user data and empty reply arrays
 * @param message - Raw message object from Microsoft Graph API
 * @returns Normalized IPost object
 */
const convertTeamsMessageToPost = async (message: Record<string, unknown>): Promise<IPost> => {
  // Implementation
};
```

### README Updates

If your PR changes functionality visible to users:

- Update the README.md
- Add screenshots if UI changed
- Update the Features section
- Update the Configuration section if needed

### Localization

If adding user-facing text:

1. Add string to `src/webparts/teamsFeed/loc/en-us.js`
2. Add type to `src/webparts/teamsFeed/loc/mystrings.d.ts`
3. Use the string: `{strings.YourNewString}`

## 🚀 Release Process

Maintainers handle releases following semantic versioning:

- **Major version** (1.0.0 → 2.0.0): Breaking changes
- **Minor version** (1.0.0 → 1.1.0): New features, backward compatible
- **Patch version** (1.0.0 → 1.0.1): Bug fixes

## 📋 Commit Message Convention

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `perf`: Performance improvement
- `refactor`: Code refactoring
- `docs`: Documentation changes
- `test`: Test changes
- `chore`: Build/tooling changes
- `style`: Code style changes (formatting, etc.)

### Examples

```
feat: add reaction picker to posts

fix: resolve XSS vulnerability in post content

perf: memoize expensive calculations in ReactionsBar

docs: update installation instructions

test: add unit tests for GraphRestHelper

chore: upgrade to SPFx 1.22.2
```

## 🎓 Learning Resources

New to SPFx or React? Here are some resources:

- [SharePoint Framework Tutorial](https://docs.microsoft.com/sharepoint/dev/spfx/set-up-your-development-environment)
- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/)
- [Fluent UI Documentation](https://developer.microsoft.com/fluentui)

## 💬 Questions?

- Open a [Discussion](https://github.com/yourusername/spfx-teamsfeed-sync/discussions)
- Ask on [Stack Overflow](https://stackoverflow.com/questions/tagged/spfx) with the `spfx` tag
- Join the [Microsoft 365 PnP Community](https://aka.ms/m365pnp)

## 🙏 Thank You!

Your contributions make this project better for everyone. We appreciate your time and effort! 

---

**Happy Coding! 🚀**
