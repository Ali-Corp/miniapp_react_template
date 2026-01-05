# React Miniapp Template

A production-ready React template for building miniapps for the ALI superapp ecosystem.

## Features

- **ALI Platform Integration** - Built specifically for ALI MiniApp SDK
- **Host App Abstraction Layer** - Clean interface for all host app communications
- **TypeScript First** - Full type safety throughout the application
- **Modern React** - React 19 with hooks, suspense, and latest patterns
- **Zustand State Management** - Simple and performant global state
- **Tailwind CSS** - Utility-first styling with custom theme
- **React Router v7** - MemoryRouter for webview compatibility
- **Vite Build Tool** - Fast development and optimized production builds
- **Testing Ready** - Jest + React Testing Library setup
- **i18n Support** - Multi-language with react-i18next
- **Production Optimized** - Auto-generates deploy.zip with minified assets

## Quick Start

### 1. Install Dependencies

```bash
yarn install
```

### 2. Start Development

```bash
yarn start
```

The app will open at `http://localhost:3000`

## Project Structure

```
template/
├── src/
│   ├── assets/           # Static assets (images, icons)
│   ├── components/       # Reusable components
│   │   ├── Page/        # Page wrapper with routing animations
│   │   └── Modal/       # Modal components
│   ├── pages/           # Full-screen pages
│   │   ├── dashboard/   # Dashboard page (home)
│   │   ├── page-a/      # Demo page A (router demo)
│   │   ├── page-b/      # Demo page B (router demo)
│   │   ├── page-c/      # Demo page C (router demo)
│   │   └── error/       # Error page
│   ├── route/           # React Router configuration
│   │   ├── appRoute.tsx # Route definitions with nested routes
│   │   ├── routePath.ts # Route constants
│   │   └── useCustomNavigate.ts # Custom navigation hook
│   ├── services/        # API services
│   │   ├── BaseService.ts      # HTTP client base class
│   │   └── HostAppService.ts   # Host app abstraction
│   ├── zustand/         # Zustand stores
│   │   ├── userStore.ts        # User state
│   │   └── notificationStore.ts # Loading/notification state
│   ├── utils/           # Utilities
│   │   ├── hostapp/     # ALI platform integration
│   │   │   ├── index.ts # Main export (ALI implementation)
│   │   │   └── ali/     # ALI platform implementation
│   │   ├── hooks/       # Custom hooks
│   │   └── contexts/    # React contexts
│   ├── types/           # TypeScript types
│   ├── i18n/            # Internationalization
│   ├── css/             # Global styles
│   ├── lib/             # Library utilities
│   ├── App.tsx          # Root component
│   └── index.tsx        # Entry point
├── .cursor/rules/       # Cursor AI rules
├── vite.config.ts       # Vite configuration
├── tsconfig.json        # TypeScript configuration
├── tailwind.config.js   # Tailwind configuration
├── package.json         # Dependencies
└── README.md            # This file
```

## Architecture

### Host App Integration

The template provides a clean interface for ALI MiniApp SDK:

```typescript
// All ALI SDK functions are exported from src/utils/hostapp
import { init, openWebPage, addEventListener } from 'src/utils/hostapp'

// Initialize the miniapp
const initData = await init()

// Use ALI SDK features
await openWebPage('https://example.com')

// Listen to events
adEventListener(HostAppEvents.RECEIVE_JSON_INFO, handleEvent)
```

**Benefits:**

- Direct access to ALI SDK features
- Type-safe wrappers
- Easy testing with mocks

### State Management

Uses Zustand for simple, performant state management:

```typescript
// Create a store
export const useUserStore = create<UserStore>()((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  reset: () => set({ user: null }),
}))

// Use in components
const { user, setUser } = useUserStore()
```

### Routing

Uses MemoryRouter (required for webviews) with nested routes:

```typescript
// Define routes in src/route/appRoute.tsx
const router = createMemoryRouter([
  {
    path: '/',
    element: <DashboardPage />,
    children: [
      { path: '/page-a', element: <PageA /> },
      { path: '/page-b', element: <PageB /> },
    ],
  },
  { path: '/error', element: <ErrorPage /> },
])

// Use custom navigation hook for better control
import { useCustomNavigate } from 'src/route/useCustomNavigate'

const { navigate, pop } = useCustomNavigate()

// Navigate to a route
navigate('/page-a')

// Go back one page
pop(1)

// Use route constants for type safety
import { ROUTE_PATH } from 'src/route/routePath'
navigate(ROUTE_PATH.pageA)
```

## Development Workflow

### Adding a New Page

1. Create page component in `src/pages/your-page/index.tsx`
2. Add route path to `src/route/routePath.ts`
3. Add route definition to `src/route/appRoute.tsx` (as child route if needed)

```typescript
// src/route/routePath.ts
export const ROUTE_PATH = {
  yourPage: '/your-page',
}

// src/route/appRoute.tsx
const YourPage = lazy(() => import('src/pages/your-page'))

const router = createMemoryRouter([
  {
    path: '/',
    element: <DashboardPage />,
    children: [
      { path: ROUTE_PATH.yourPage, element: <YourPage /> },
    ],
  },
])
```

### Adding a New Zustand Store

1. Create store file in `src/zustand/`
2. Define store type and initial state
3. Export custom hook
4. Use in components

```typescript
// src/zustand/yourStore.ts
export const useYourStore = create<YourStore>()((set) => ({
  data: null,
  setData: (data) => set({ data }),
}))
```



## Building for Production

### Build Command

```bash
yarn build
```

This will:

1. Run TypeScript compiler checks
2. Build optimized production bundle with Vite
3. Generate `deploy.zip` containing all assets
4. Drop all `console.log` and `debugger` statements
5. Minify code and optimize images

### Build Output

- `dist/` - Build output directory
- `deploy.zip` - Ready-to-deploy package

### Build Configuration

Customize build in `vite.config.ts`:

```typescript
build: {
  outDir: env.BUILD_OUT_DIR || 'dist',
  minify: isProduction,
  sourcemap: !isProduction,
}
```

## Testing

### Run Tests

```bash
# Run all tests
yarn test

# Watch mode
yarn test:watch
```

### Test Structure

Tests co-located with components:

```
src/
└── components/
    └── Button/
        ├── Button.tsx
        └── Button.test.tsx
```

### Example Test

```typescript
import { render, screen } from '@testing-library/react'
import { Button } from './Button'

test('renders button with text', () => {
  render(<Button>Click me</Button>)
  expect(screen.getByText('Click me')).toBeInTheDocument()
})
```

## Code Quality

### Linting

```bash
# Run ESLint
yarn lint

# Auto-fix issues
yarn lint --fix
```

### Formatting

```bash
# Format code
yarn format

# Check formatting
yarn format:check
```

### Code Conventions

- **Functional Components Only** - No class components
- **TypeScript Everywhere** - All files use `.ts` or `.tsx`
- **Interfaces Over Types** - Prefer `interface` for object shapes
- **Tailwind for Styling** - Avoid custom CSS
- **Mobile-First** - Design for mobile webview
- **SOLID Principles**

## Internationalization

### Adding Translations

1. Add keys to `src/i18n/vi.ts` and `src/i18n/en.ts`
2. Use in components with `useTranslation` hook

```typescript
// src/i18n/vi.ts
export default {
  welcome: 'Chào mừng',
}

// In component
import { useTranslation } from 'react-i18next'

const { t } = useTranslation()
return <h1>{t('welcome')}</h1>
```

### Change Language

```typescript
import i18n from 'src/i18n'

i18n.changeLanguage('en')
```

## Deployment

### ALI Ecosystem

1. Build the project: `yarn build`
2. Upload `deploy.zip` to ALI developer portal

## Learn More

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vite.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Zustand](https://zustand-demo.pmnd.rs)
- [React Router](https://reactrouter.com)
- [ALI Miniapp SDK](https://ali-corp.github.io/js-miniapp-sdk/)

## License

MIT
