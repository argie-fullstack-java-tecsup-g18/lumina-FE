# Project Architecture

## 1. Project Overview

### Description
Lumina FE React - A modern React frontend application built with Vite, TypeScript, and Tailwind CSS. The project serves as a starting template for developing the Lumina frontend interface.

### Purpose
Provide a responsive, maintainable frontend interface for the Lumina application, leveraging modern web technologies and best practices for React development.

### Target Users
Frontend developers, UI/UX designers, and end-users interacting with the Lumina web application.

### Main Features
- Interactive UI components with Tailwind CSS styling
- Component-based architecture using React 19
- State management with React hooks
- Responsive design with Tailwind CSS v4
- Vite-powered development server with hot module replacement

## 2. Technology Stack

### Frontend
- **React 19.3.1** - UI library
- **Vite 8.4.3** - Build tool and development server
- **TypeScript** - Type-safe JavaScript (tsconfig.json configured)
- **Tailwind CSS 4.3.5** - Utility-first CSS framework

### Additional Technologies
- **@tailwindcss/vite** - Tailwind Vite integration
- **@vitejs/plugin-react** - React Fast Refresh support
- **eslint** - Code linting with React plugins
- **typescript-eslint** - ESLint rules for TypeScript React

## 3. Application Architecture

### Architectural Approach
Component-based architecture using React 19 with Vite build pipeline. Follows modern React patterns with functional components, hooks, and TypeScript typing. Separation of concerns between presentation and logic.

### Main Components
- **App.tsx** - Root component with main layout and demo UI
- **Pages** - Route-based page components (currently App serves as primary page)
- **Components** - Reusable UI components (organized under src/Components/)
- **Hooks** - Custom React hooks for business logic
- **Layouts** - Page layout structures
- **Services** - API integration and external service calls
- **Types** - TypeScript type definitions
- **Utils** - Utility functions and helpers

### Component Communication
- Parent-child component hierarchy via React props
- Context API for global state when needed
- Custom hooks for shared logic
- Emit events for upward communication

## 4. Project Structure

```text
src/
├── assets/          - Static assets (images, icons, SVGs)
├── Components/      - Reusable UI components
├── features/        - Feature-specific components and logic
├── hooks/           - Custom React hooks
├── layouts/         - Page layout components
├── pages/           - Page-level components/routes
├── services/        - API services and external integrations
├── types/           - TypeScript type definitions
├── utils/           - Utility functions
└── main.tsx         - Application entry point
```

Note: Structure is in initial setup phase and will evolve as features are implemented.

## 5. Frontend Architecture

### UI Components
- Components organized by functionality/features
- Presentational components receive data via props
- Container components manage state and data fetching
- Component reuse via composition over inheritance

### Pages and Routing
- **Routing library**: React Router (to be configured)
- Route-based code splitting with Vite
- Protected routes for authenticated areas
- Public routes for onboarding/landing

### State Management
- **Global state**: React Context API or Zustand (to be decided)
- **Local state**: React useState, useReducer hooks
- URL state via search params / params
- persistent state via localStorage sessionStorage when appropriate

### Data Fetching
- API services in `src/services/`
- Fetch/Axios for HTTP requests
- Data caching strategies
- Loading and error state management
- Request interception for authentication headers

### Forms and Validation
- **Form library**: Formik
- **Schema validation**: Zod
- Formik + Zod integration for type-safe form handling
- Server-side validation integration
- Real-time validation feedback

### Styling
- **CSS strategy**: Tailwind CSS v4 utility-first
- **Design system**: CSS-first configuration declared with `@theme` in `src/styles/global.css` (custom colors, font sizes, and `@utility` classes)
- **Configuration**: No `tailwind.config.js`; Tailwind CSS v4 is configured entirely in CSS via `@theme` (do not reintroduce a JS/TS config file)
- **Component styling**: Tailwind classes inline; global styles in `src/styles/global.css`
- **Responsive design**: Mobile-first breakpoints
- **Fonts**
  - **Title font**: Fraunces
  - **Body font**: Plus Jakarta Sans

## 6. Backend Integration

### API Communication
- Base API URL configured via environment variables (`VITE_API_BASE_URL`)
- Request/response interceptors for error handling
- Type-safe API endpoints via TypeScript types
- Retry logic for transient failures

### Authentication
- JWT token storage in httpOnly cookies or localStorage
- Token auto-refresh via refresh token endpoint
- Protected route guards
- Logout cleanup

### Error Handling
- Centralized error handling in API service layer
- User-friendly error messages
- Error boundaries for component-level failures
- Graceful degradation on API failures

## 7. Code Organization and Conventions

- **Naming conventions**: camelCase for variables/functions, PascalCase for components
- **BEM methodology**: Block-Element-Modifier for CSS class naming conventions
- **Component responsibilities**: Single responsibility principle
- **Business logic separation**: Custom hooks handle logic, components handle presentation
- **Module independence**: Minimize cross-module dependencies
- **Type organization**: Types in `src/types/`, exported per feature/domain
- **Linting**: ESLint with React and TypeScript plugins
- **Prettier**: Code formatting (configured in eslint.config.js)

## 8. Testing Strategy

- **Unit tests**: Vitest for component and utility testing
- **Integration tests**: Vitest for component integration
- **End-to-end**: Playwright (to be configured)
- **Test coverage**: Aim for 80%+ critical path coverage
- **CI/CD**: GitHub Actions for test execution and build verification

## 9. Security Considerations

- XSS prevention: Sanitize user-generated content
- CSRF protection: Token-based authentication
- API rate limiting: Implement on backend
- Dependency security: Regular `npm audit` and updates
- Environment variable protection: No secrets in client code
- Content Security Policy: Configure for production

## 10. Technical Constraints and Pending Decisions

- Routing library: React Router v7 (decision pending)
- State management solution: Zustand or React Context (decision pending)
- UI component library: Custom with Tailwind vs. component library (decision pending)
- Styling solution: Tailwind CSS v4 (confirmed)
- Testing framework: Vitest + React Testing Library (decision pending)
- Backend API specification: To be defined with backend team
- Database technology: To be determined based on backend architecture

## 11. Architecture Evolution

This document must reflect the actual approved architecture. Update it whenever an approved architectural change affects the project. Do not document hypothetical architecture as implemented.

Current status: Initial setup - React 19 + Vite + Tailwind CSS v4 template project.