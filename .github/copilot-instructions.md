# GitHub Copilot Instructions for SPFx Teams Feed Sync

## Project Overview
This is a **SharePoint Framework (SPFx) v1.22.2** web part that synchronizes and displays Microsoft Teams channel messages in SharePoint. The solution provides a social feed experience with reactions, comments, and rich text posting capabilities.

## Technology Stack
- **Framework**: SharePoint Framework (SPFx) 1.22.2
- **UI Library**: Fluent UI React (@fluentui/react)
- **Language**: TypeScript 5.3
- **Package Manager**: pnpm
- **Testing**: Jest
- **Build Tool**: Gulp, Webpack

## Architecture & Code Organization

### Component Structure
```
src/webparts/teamsFeed/
├── components/
│   ├── TeamsFeed.tsx          # Main container (with memoized callbacks)
│   ├── Feed.tsx               # Feed display (React.memo wrapped)
│   ├── Post.tsx               # Individual post (React.memo wrapped)
│   ├── PostComposer.tsx       # Rich text post editor (React.memo wrapped)
│   ├── ReactionsBar.tsx       # Reactions UI (React.memo wrapped)
│   └── models/
│       └── types.ts           # TypeScript interfaces
├── loc/                       # Localization strings
└── TeamsFeedWebPart.ts        # Web part entry point

src/helpers/
├── GraphRestHelper.ts         # Microsoft Graph API wrapper
├── PnpHelper.ts              # PnP JS utilities
└── utilityHelpers.ts         # Shared utility functions
```

## Coding Standards & Best Practices

### React Performance Optimization
**CRITICAL**: All components are performance-optimized following these rules:

1. **Always use React.memo()** for functional components
   ```typescript
   export default React.memo(ComponentName);
   ```

2. **Always use useCallback()** for event handlers passed as props
   ```typescript
   const handleClick = useCallback((id: string) => {
     // logic here
   }, [dependencies]);
   ```

3. **Always use useMemo()** for expensive calculations
   ```typescript
   const filteredData = useMemo(() => 
     data.filter(item => item.active), 
     [data]
   );
   ```

4. **Stable dependencies in useEffect**
   - Avoid object/array literals in dependency arrays
   - Memoize objects passed to child components
   - Use refs for values that shouldn't trigger re-renders

### Security Best Practices

1. **XSS Prevention**: Always sanitize HTML content
   ```typescript
   import { sanitizeHtml } from '../../../helpers/utilityHelpers';
   <div dangerouslySetInnerHTML={{ __html: sanitizeHtml(content) }} />
   ```

2. **API Error Handling**: Use try-catch with proper error formatting
   ```typescript
   import { formatError } from '../../../helpers/utilityHelpers';
   try {
     await apiCall();
   } catch (err) {
     console.error('Context:', formatError(err));
   }
   ```

### TypeScript Guidelines

1. **Strict Typing**: Always define explicit types, avoid `any`
   ```typescript
   interface IPostProps {
     post: IPost;
     currentUserId: string;
     onReaction: (postId: string, emoji: string) => void;
   }
   ```

2. **Type Guards**: Use type guards for API responses
   ```typescript
   const r = reaction as Record<string, unknown>;
   ```

3. **Nullish Coalescing**: Use `??` for default values
   ```typescript
   const userId = props.userId ?? 'currentUser';
   ```

### Component Lifecycle Management

1. **Cleanup**: Always cleanup in useEffect
   ```typescript
   useEffect(() => {
     const handler = () => {};
     document.addEventListener('click', handler);
     return () => document.removeEventListener('click', handler);
   }, []);
   ```

2. **Mounted State**: Use ref to track mounted state for async operations
   ```typescript
   const isMountedRef = useRef(true);
   useEffect(() => {
     return () => { isMountedRef.current = false; };
   }, []);
   ```

### Microsoft Graph API Integration

1. **Use GraphRestHelper**: Don't call Graph API directly
   ```typescript
   await graphClient.getChannelMessages(teamId, channelId);
   ```

2. **Handle API Failures Gracefully**: Provide fallback to mock data
   ```typescript
   try {
     const data = await apiCall();
   } catch (err) {
     setIsUsingMockData(true);
     setData(getMockData());
   }
   ```

3. **Batch Operations**: Use Promise.all for parallel operations
   ```typescript
   const posts = await Promise.all(
     messages.map(msg => convertTeamsMessageToPost(msg))
   );
   ```

## File Naming Conventions

- **Components**: PascalCase (`TeamsFeed.tsx`, `Post.tsx`)
- **Styles**: Component.module.scss (`TeamsFeed.module.scss`)
- **Types**: Descriptive interfaces with `I` prefix (`IPost`, `ITeamsFeedProps`)
- **Helpers**: camelCase (`utilityHelpers.ts`, `GraphRestHelper.ts`)

## Localization

- All user-facing strings must use localization
- Import: `import * as strings from 'TeamsFeedWebPartStrings';`
- Usage: `{strings.PublishButton}`
- Define in: `src/webparts/teamsFeed/loc/en-us.js` and `mystrings.d.ts`

## Testing Guidelines

1. **Unit Tests**: Place in `__tests__` folder
2. **Coverage**: Aim for >80% coverage
3. **Mock External Dependencies**: Mock Graph API calls

## SPFx-Specific Guidelines

1. **Property Pane**: Define configuration in `TeamsFeedWebPart.ts`
2. **Context**: Pass SPFx context via props, not globals
3. **Assets**: Place in `assets/` folder, reference via `require()`
4. **Manifests**: Edit in `config/` folder

## Common Patterns

### Adding a New Feature
1. Define types in `models/types.ts`
2. Add localization strings
3. Create component with React.memo
4. Add helper functions in `utilityHelpers.ts` if reusable
5. Update parent component with memoized callbacks
6. Write unit tests

### API Integration Pattern
```typescript
const fetchData = useCallback(async (): Promise<void> => {
  setIfMounted(() => setIsLoading(true));
  try {
    const result = await graphClient.getData();
    setIfMounted(() => setData(result));
  } catch (err) {
    console.error('Error:', formatError(err));
    setIfMounted(() => setError(strings.ErrorMessage));
  } finally {
    setIfMounted(() => setIsLoading(false));
  }
}, [graphClient, setIfMounted]);
```

## Debugging

- **Development**: `pnpm start` (opens workbench)
- **Production Build**: `pnpm build`
- **Package**: `gulp bundle --ship && gulp package-solution --ship`
- **Browser DevTools**: React DevTools + Profiler for performance
- **Logs**: Check browser console for Graph API errors

## Performance Considerations

- **Virtual Scrolling**: Consider for >100 posts (future enhancement)
- **Lazy Loading**: Images loaded on-demand
- **Debouncing**: Input events debounced (e.g., typing in post composer)
- **Memoization**: All expensive operations memoized

## Don't Do This

❌ Inline arrow functions in JSX render
❌ Creating objects/arrays in render without useMemo
❌ Using `any` type without justification
❌ Forgetting to sanitize HTML from external sources
❌ Direct DOM manipulation (use React refs)
❌ Global state without proper context
❌ Hardcoded strings (use localization)

## Version Control

- **Main Branch**: Production-ready code
- **Commit Messages**: Conventional Commits format
  - `feat:` new feature
  - `fix:` bug fix
  - `perf:` performance improvement
  - `refactor:` code refactoring
  - `docs:` documentation
  - `test:` tests

## Useful Commands

```bash
pnpm install          # Install dependencies
pnpm start            # Start dev server
pnpm build            # Build for production
pnpm test             # Run tests
pnpm test:watch       # Run tests in watch mode
gulp clean            # Clean build artifacts
gulp bundle --ship    # Production bundle
gulp package-solution --ship  # Create .sppkg
```

## External Resources

- [SPFx Docs](https://docs.microsoft.com/sharepoint/dev/spfx/sharepoint-framework-overview)
- [Fluent UI React](https://developer.microsoft.com/fluentui#/controls/web)
- [Microsoft Graph API](https://docs.microsoft.com/graph/api/overview)
- [React Performance](https://react.dev/learn/render-and-commit)

---

When suggesting code, always:
1. Follow these guidelines strictly
2. Include proper TypeScript types
3. Add localization strings
4. Apply performance optimizations (memo, useCallback, useMemo)
5. Handle errors gracefully
6. Write clean, maintainable code
