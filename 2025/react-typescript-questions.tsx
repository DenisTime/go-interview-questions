// React/TypeScript Interview Questions - Senior Level
// Comprehensive guide covering React fundamentals, TypeScript, state management,
// performance optimization, and architectural patterns

import React, {
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef,
  useReducer,
  createContext,
  useContext,
  memo,
  lazy,
  Suspense
} from 'react';

interface Question {
  question: string;
  answer: string;
}

export const ReactTypeScriptQuestions = () => {
  const [questions, setQuestions] = useState<Question[]>([]);

  useEffect(() => {
    const allQuestions: Question[] = [];

    // ===================================================================
    // 🔹 CORE REACT & TYPESCRIPT FUNDAMENTALS
    // ===================================================================

    allQuestions.push({
      question: "Explain React's rendering and reconciliation process. How does the Fiber architecture improve upon the old stack reconciler?",
      answer: `React's reconciliation process compares the virtual DOM tree to find minimal changes needed in the real DOM.
The Fiber architecture introduced incremental rendering, allowing React to split work into chunks and pause/resume rendering.
This enables features like Suspense, concurrent rendering, and time-slicing. Fiber nodes are JavaScript objects representing
work units, creating a linked list for traversal. This allows React to prioritize updates and maintain responsiveness.`
    });

    allQuestions.push({
      question: "What's the difference between controlled and uncontrolled components? When would you use each approach?",
      answer: `Controlled components have their state managed by React via useState/props - the source of truth is React state.
Uncontrolled components manage their own state via DOM refs. Use controlled for forms needing validation, dynamic updates,
or conditional logic. Use uncontrolled for simple forms, file inputs, or when integrating with non-React code. Controlled
gives more control but requires more code; uncontrolled is simpler but less flexible.`
    });

    allQuestions.push({
      question: "How do TypeScript generics work with React components? Provide examples of when you'd use generic components.",
      answer: `Generic components allow type-safe, reusable components. Example: a List<T> component that renders any item type,
a Modal<T> with typed props, or a Form<T> with typed field names. Use generics for: data grids, dropdowns with typed options,
HOCs that preserve prop types, hooks that return typed values. They provide type safety while maintaining flexibility.`
    });

    allQuestions.push({
      question: "Explain TypeScript's discriminated unions and how they help with component props and state management.",
      answer: `Discriminated unions use a common property (discriminant) to narrow types. Example: a status field that determines
which other fields are present. This prevents impossible states: { status: 'loading' } can't have data, while { status: 'success',
data: T } must have data. TypeScript narrows types in switch/if statements. Perfect for API states, form steps, and complex
component states where different modes require different data.`
    });

    allQuestions.push({
      question: "What are React's rules of hooks? Why do these rules exist and what problems do they prevent?",
      answer: `Rules: only call hooks at top level (not in loops/conditions/nested functions), only in function components or
custom hooks. These rules ensure hooks are called in the same order every render, which is critical because React relies on
call order to maintain hook state between renders. Breaking these rules causes state mismatches, stale closures, and
unpredictable behavior. The dependency array in useEffect must include all values from the component scope it uses.`
    });

    // ===================================================================
    // 🔹 STATE MANAGEMENT & DATA FLOW
    // ===================================================================

    allQuestions.push({
      question: "Compare useState vs useReducer. When would you choose one over the other?",
      answer: `useState is simpler for independent state values and straightforward updates. useReducer is better for: complex
state logic with multiple sub-values, when next state depends on previous state, when you need predictable state transitions.
useReducer centralizes state logic, makes testing easier, and pairs well with TypeScript discriminated unions. Use useState
for simple values like booleans and strings; useReducer for complex objects and interdependent state.`
    });

    allQuestions.push({
      question: "How does Context API work? What are its performance implications and when should you NOT use it?",
      answer: `Context provides data to components without prop drilling using Provider/Consumer pattern. Performance caveat:
all consumers re-render when context value changes, even if they use only part of the value. Don't use for: frequently
changing values (causes excessive re-renders), large component trees without optimization, simple parent-child communication.
Use composition instead of context when possible. Split contexts by update frequency and optimize with useMemo for context values.`
    });

    allQuestions.push({
      question: "What's your approach to global state management? Compare Redux, Zustand, Jotai, and React Query.",
      answer: `Redux: predictable with strict patterns, great DevTools, verbose boilerplate. Use for complex apps with time-travel
debugging needs. Zustand: minimal boilerplate, simple API, no providers. Good for most apps. Jotai: atomic state model, granular
updates, bottom-up approach. Excellent for derived state. React Query: specialized for server state, handles caching/refetching/
invalidation. Use for API data. I often combine React Query for server state with Zustand/Jotai for client state.`
    });

    allQuestions.push({
      question: "How do you handle prop drilling? What are the alternatives and their trade-offs?",
      answer: `Prop drilling is passing props through components that don't use them. Alternatives: 1) Component composition -
pass JSX as children/props instead of data. 2) Context API - for truly global data. 3) State management libraries - for complex
shared state. 4) Render props/HOCs - for cross-cutting concerns. Composition is often best as it maintains explicit data flow
without context overhead. Context is good for theme, auth, locale. Don't reach for global state too early.`
    });

    allQuestions.push({
      question: "Explain immutability in React. Why is it important and how do you maintain it with complex nested state?",
      answer: `Immutability is crucial for React's reconciliation and change detection - React compares references to detect changes.
Mutating state directly causes bugs because React won't detect the change. For nested updates: use spread operator for shallow
copies, Immer library for deep updates with mutable syntax, or normalize state shape to avoid nesting. Always return new objects/
arrays from state updates. Consider useReducer with Immer for complex state.`
    });

    // ===================================================================
    // 🔹 PERFORMANCE & OPTIMIZATION
    // ===================================================================

    allQuestions.push({
      question: "Explain the differences between useMemo, useCallback, and React.memo. When should you use each?",
      answer: `useMemo memoizes computed values, useCallback memoizes functions, React.memo memoizes entire components. Use useMemo
for expensive calculations. Use useCallback when passing functions to optimized child components or as effect dependencies. Use
React.memo for pure components that render often with same props. Don't over-optimize - these add overhead. Profile first,
optimize only when needed. Most useful in large lists, complex calculations, and preventing child re-renders.`
    });

    allQuestions.push({
      question: "What causes unnecessary re-renders in React and how do you prevent them?",
      answer: `Causes: parent re-renders by default re-render children, creating new object/array/function references on each render,
context value changes, unnecessary state updates. Prevention: React.memo for components, useMemo for values, useCallback for
functions, split contexts, move state down, lift content up (composition), use keys properly in lists, avoid inline object/function
creation in JSX, use state updater functions, consider libraries like Zustand that update only subscribers.`
    });

    allQuestions.push({
      question: "How do you implement code splitting and lazy loading in React? What are the best practices?",
      answer: `Use React.lazy() with dynamic import() for route-based or component-based splitting. Wrap lazy components in Suspense
with fallback UI. Best practices: split by routes first, then by heavy components (modals, charts), preload on hover/route change
intent, avoid lazy-loading above-the-fold content, use named chunks in webpack, implement error boundaries for loading failures.
Consider using libraries like @loadable/component for SSR support and better control.`
    });

    allQuestions.push({
      question: "What tools and techniques do you use for React performance profiling and optimization?",
      answer: `Tools: React DevTools Profiler for component render times and flamegraphs, Chrome Performance tab for overall app
performance, Lighthouse for web vitals, why-did-you-render for debugging re-renders. Techniques: profile before optimizing,
focus on components that render frequently, check bundle size with webpack-bundle-analyzer, implement virtualization for long
lists (react-window), optimize images, use Suspense for better loading states, monitor Web Vitals (LCP, FID, CLS).`
    });

    allQuestions.push({
      question: "How do you optimize bundle size in a React application?",
      answer: `Strategies: code splitting with lazy/dynamic imports, tree shaking with ES modules, analyze bundle with webpack-bundle-analyzer,
use lighter alternatives (date-fns over moment, preact aliases), dynamic imports for heavy libraries, optimize dependencies
(check for duplicate deps, use peerDependencies), enable compression (gzip/brotli), use production builds, implement route-based
splitting, lazy-load images, use CDN for static assets, consider micro-frontends for very large apps.`
    });

    // ===================================================================
    // 🔹 HOOKS & ADVANCED PATTERNS
    // ===================================================================

    allQuestions.push({
      question: "What are the best practices for useEffect? How do you handle cleanup and avoid common pitfalls?",
      answer: `Best practices: declare dependencies honestly in array, return cleanup functions for subscriptions/timers, use
separate effects for unrelated logic, avoid objects/functions in dependencies (use useCallback/useMemo), handle race conditions
with abort controllers or boolean flags, understand closure captures, use useEffectEvent (experimental) for event handlers.
Common pitfalls: infinite loops from missing deps, stale closures, not cleaning up, running effects on every render. Run effects
only when needed.`
    });

    allQuestions.push({
      question: "How do you design custom hooks? What patterns make hooks reusable and testable?",
      answer: `Design patterns: single responsibility, return both data and actions, use TypeScript generics for flexibility,
handle loading/error states, support cancellation, provide sensible defaults. Make testable by: avoiding direct DOM access,
accepting dependencies as parameters, keeping pure logic separate, returning stable references with useCallback. Name with 'use'
prefix. Examples: useAsync, useDebounce, useLocalStorage, usePrevious. Focus on composability and let hooks call other hooks.`
    });

    allQuestions.push({
      question: "Explain useRef patterns beyond DOM references. How do you use refs for persisting values across renders?",
      answer: `useRef creates mutable containers that persist across renders without causing re-renders. Use cases: store previous
values, track if component is mounted, store timer/subscription IDs, cache expensive objects, avoid stale closures in callbacks.
Unlike state, changing ref.current doesn't trigger re-renders. Common pattern: combine with useEffect to track previous props/state.
Also useful for imperative APIs like focusing inputs or integrating with third-party libraries requiring DOM access.`
    });

    allQuestions.push({
      question: "What's the difference between useEffect and useLayoutEffect? When do you need useLayoutEffect?",
      answer: `useEffect runs asynchronously after paint, useLayoutEffect runs synchronously before paint. Use useLayoutEffect when:
measuring/manipulating DOM before browser paints (tooltips, animations), preventing flicker from DOM changes, synchronizing with
external systems that depend on layout. Most of the time useEffect is correct - it doesn't block painting. useLayoutEffect can
cause performance issues if overused. SSR note: useLayoutEffect throws warnings on server, need conditional logic.`
    });

    allQuestions.push({
      question: "Explain React 18's concurrent features: useTransition, useDeferredValue, and Suspense. When would you use each?",
      answer: `useTransition marks state updates as non-urgent, keeping UI responsive during expensive operations. Returns isPending
flag for loading states. useDeferredValue defers updating a value, rendering stale value while new value loads. Use for search
inputs triggering expensive renders. Suspense handles async operations declaratively, showing fallback UI during loading. Use
together: Suspense for data fetching, useTransition for user interactions, useDeferredValue for derived expensive values. These
enable concurrent rendering without blocking main thread.`
    });

    // ===================================================================
    // 🔹 TYPESCRIPT ADVANCED
    // ===================================================================

    allQuestions.push({
      question: "How do you type complex component props with TypeScript, including union types and discriminated unions?",
      answer: `Use discriminated unions for mutually exclusive props (e.g., variant that determines which props are available).
Use intersection types (&) to combine common props with variant-specific ones. Use generics for flexible, type-safe components.
Example: Button with variant 'link' requires href, 'button' requires onClick. TypeScript enforces correct prop combinations.
Also use utility types: Partial, Pick, Omit, Required for prop variations. Extract complex types to separate type definitions.`
    });

    allQuestions.push({
      question: "Explain TypeScript utility types and how they help with React development (Partial, Pick, Omit, Record, etc.)",
      answer: `Partial<T> makes all properties optional - useful for update functions. Pick<T, K> selects specific properties -
extracting subset of props. Omit<T, K> excludes properties - removing props when extending. Required<T> makes all optional props
required. Record<K, V> creates object types with specific key-value types. Readonly<T> prevents mutations. ReturnType<T> extracts
return type from functions. Use for: extending component props, typing form state, API responses, creating prop variations.`
    });

    allQuestions.push({
      question: "How do you handle TypeScript type inference in React hooks and ensure type safety?",
      answer: `TypeScript infers most hook types automatically. Explicitly type when needed: useState<Type>(initialValue), useRef<Type>(null).
For useReducer, type state and action with discriminated unions. Custom hooks benefit from generics for flexibility. Use type
guards in conditions to narrow types. Avoid 'any' - use 'unknown' and type guards instead. For event handlers, use React.MouseEvent<HTMLButtonElement>.
Type props interfaces explicitly. Enable strict mode in tsconfig for maximum safety.`
    });

    allQuestions.push({
      question: "What are conditional types and mapped types? How do you use them for advanced React typing?",
      answer: `Conditional types use extends to create type logic: T extends U ? X : Y. Mapped types transform existing types:
{ [K in keyof T]: T[K] }. Use cases: inferring prop types from component state, creating readonly versions, extracting handler
types, typing HOCs that add props, polymorphic components (as prop), event handler typing. Example: ComponentProps<typeof Component>
extracts props. Advanced patterns include recursive conditional types for deep transformations.`
    });

    allQuestions.push({
      question: "How do you type Higher-Order Components (HOCs) and render props patterns in TypeScript?",
      answer: `HOCs are generic functions that accept and return components. Type signature: <P extends object>(Component: ComponentType<P>) =>
ComponentType<P & InjectedProps>. Use Omit to remove injected props from public interface. For render props: type the function
prop with parameters and return type. Example: children: (data: T) => ReactNode. Consider using hooks instead for better type
inference. When typing HOCs, preserve refs with forwardRef and preserve static properties.`
    });

    // ===================================================================
    // 🔹 ASYNC & SIDE EFFECTS
    // ===================================================================

    allQuestions.push({
      question: "What are the different data fetching patterns in React? Compare useEffect vs libraries like React Query.",
      answer: `Patterns: 1) useEffect with fetch - manual, requires loading/error states, caching, race conditions handling. 2) React Query -
automatic caching, refetching, background updates, optimistic updates, pagination. 3) SWR - similar to React Query, stale-while-revalidate.
4) Suspense for data fetching - experimental. React Query/SWR handle cache invalidation, request deduplication, retry logic out of box.
Use vanilla useEffect for simple one-off requests; React Query for complex data needs.`
    });

    allQuestions.push({
      question: "How do you handle race conditions in useEffect when fetching data? What patterns prevent stale data issues?",
      answer: `Race conditions occur when responses arrive out of order. Solutions: 1) Cleanup with boolean flag to ignore stale responses.
2) AbortController to cancel pending requests. 3) Use latest ref pattern to track current request. 4) Libraries like React Query handle
this automatically. Always cleanup in useEffect return function. For TypeScript, properly type abort signal. Consider debouncing rapid
requests with useDebounce.`
    });

    allQuestions.push({
      question: "Explain Error Boundaries in React. How do you handle errors in async code and hooks?",
      answer: `Error Boundaries catch errors in rendering, lifecycle methods, and constructors of child tree. Implement with class component
using componentDidCatch and static getDerivedStateFromError. They DON'T catch: event handlers, async code, SSR, errors in error boundary
itself. For async/hooks errors: catch in try-catch and set error state. For event handlers: wrap in try-catch. Consider react-error-boundary
library for functional approach. Always provide fallback UI and error recovery mechanisms.`
    });

    allQuestions.push({
      question: "How does Suspense work for data fetching? What are its limitations and best practices?",
      answer: `Suspense lets components 'suspend' rendering while waiting for async data, showing fallback UI. Works by throwing promises -
React catches and shows fallback until promise resolves. Best with libraries designed for it (React Query with suspense mode, Relay).
Limitations: not for useEffect data fetching, experimental for data fetching (stable for code splitting), requires special data sources.
Best practices: wrap multiple components with single Suspense, provide meaningful fallbacks, combine with ErrorBoundaries, use transitions
for smoother UX.`
    });

    allQuestions.push({
      question: "What's your approach to handling cancellation and cleanup in async operations?",
      answer: `Use AbortController with fetch API - pass signal to request, call abort() in cleanup. For other async: use cleanup flag to
ignore results if unmounted. Always cleanup subscriptions, timers, and listeners in useEffect return. TypeScript helps track cleanup
requirements. Consider libraries that handle cleanup automatically (React Query). Pattern: save subscription/timer ID in ref, cleanup
in useEffect return. Test cleanup by unmounting component rapidly during async operations.`
    });

    // ===================================================================
    // 🔹 ROUTING & NAVIGATION
    // ===================================================================

    allQuestions.push({
      question: "How do you structure routing in a large React application? What are best practices for React Router?",
      answer: `Structure: centralized route config, nested routes for layouts, lazy load route components, use outlets for nested UIs.
Best practices: code split by route, use loaders for data fetching (React Router v6.4+), protected route wrappers for auth,
handle 404s and redirects, use TypeScript for route params, implement breadcrumbs, use URL for state when shareable. Consider route-based
code splitting as primary optimization strategy. Keep routing logic separate from components.`
    });

    allQuestions.push({
      question: "How do you implement protected routes and handle authentication/authorization in routing?",
      answer: `Create ProtectedRoute wrapper that checks auth state and redirects to login if needed. Store return URL for post-login
redirect. Use React Router loaders to fetch auth state before render. Handle different permission levels with role-based components.
Use Context for auth state. Consider token refresh in route transitions. Implement loading states during auth checks. For unauthorized
access, show 403 page or redirect to safe route. Always validate auth on server - client checks are UX only.`
    });

    allQuestions.push({
      question: "What's your approach to URL state management? When should state live in the URL vs component state?",
      answer: `Put in URL: filters, pagination, search queries, selected items, tabs - anything shareable or bookmarkable. Use component
state for: temporary UI state (modals, hover), sensitive data, frequently changing values. Use URLSearchParams for query params, useParams
for route params. Benefits: shareable links, browser back/forward, persistence across refreshes. Libraries: use-query-params or react-router
hooks. Sync URL with state using useEffect. Consider URL as source of truth for shareable state.`
    });

    allQuestions.push({
      question: "How do you handle route transitions and loading states in single-page applications?",
      answer: `Strategies: 1) Route-level Suspense boundaries with fallbacks. 2) useTransition for smoother transitions without loading spinners.
3) Skeleton screens for content areas. 4) Progress bars for route changes. 5) Preload routes on hover/link visible. Use React Router loaders
for data prefetching. Implement global loading state for navigation. Consider transition animations with Framer Motion. Don't show loader for
fast transitions - use useTransition's isPending with delay. Always provide feedback for slow connections.`
    });

    allQuestions.push({
      question: "What are the considerations for Server-Side Rendering (SSR) with React routing?",
      answer: `SSR considerations: route matching on server, data fetching before render, hydration state matching, handling redirects server-side,
code splitting compatibility, state serialization, handling browser-only code. Use frameworks like Next.js or Remix that solve these.
Implement StaticRouter for server, BrowserRouter for client. Ensure initial state matches server render to avoid hydration mismatch.
Handle async data with loaders or getServerSideProps. Consider streaming SSR (renderToPipeableStream) for faster TTFB.`
    });

    // ===================================================================
    // 🔹 FORMS & VALIDATION
    // ===================================================================

    allQuestions.push({
      question: "What's your approach to form handling in React? Compare controlled, uncontrolled, and library approaches.",
      answer: `Controlled: state in React, full control, easy validation, verbose for large forms. Uncontrolled: refs to DOM, simpler code,
less control. Libraries (React Hook Form, Formik): best of both, performance optimized, built-in validation, less boilerplate. Use controlled
for dynamic validation and small forms. Use React Hook Form for large forms - it minimizes re-renders with uncontrolled approach but provides
controlled-like API. Consider Zod/Yup for schema validation. Always handle loading and error states.`
    });

    allQuestions.push({
      question: "How do you implement complex form validation with TypeScript? What validation strategies do you use?",
      answer: `Strategies: 1) Inline validation with onChange. 2) Submit-time validation. 3) Field-level validation with onBlur. 4) Schema-based
with Zod/Yup - type-safe, DRY, shareable with backend. Use discriminated unions for multi-step forms. TypeScript ensures field name safety.
Show errors after blur or submit, not while typing. Provide clear error messages. Handle async validation (username availability). Consider
server-side validation responses. Use React Hook Form with Zod resolver for best TypeScript integration.`
    });

    allQuestions.push({
      question: "How do you handle complex form state with nested objects, arrays, and dynamic fields?",
      answer: `For nested state: dot notation for field names (user.address.city), or separate state slices. For arrays: use field array methods
(append, remove, move) from React Hook Form, or manual array state management with proper keys. For dynamic fields: render based on array length,
use useFieldArray hook, maintain proper keys for React reconciliation. Consider useReducer for complex interdependent state. Normalize deeply
nested structures. Libraries like React Hook Form handle complex nesting well with register paths.`
    });

    allQuestions.push({
      question: "What patterns do you use for form submission, loading states, and error handling?",
      answer: `Patterns: async onSubmit handler, disable submit during loading, show loading spinner, display field-level and form-level errors,
handle network errors gracefully, implement success feedback, prevent duplicate submissions. Use try-catch for error handling, set loading state,
update UI based on response. Consider optimistic updates for better UX. Reset form on success or keep for editing. Handle 400 errors (validation)
differently from 500 errors (server issues). Implement retry logic for failed submissions.`
    });

    allQuestions.push({
      question: "How do you optimize form performance for forms with many fields?",
      answer: `Optimizations: 1) Uncontrolled approach with React Hook Form - minimizes re-renders. 2) Split into smaller components - isolate
re-renders. 3) Use useCallback for handlers. 4) Debounce expensive validation. 5) Virtualize long field lists. 6) Lazy validation - validate
on blur or submit, not onChange. 7) Memoize computed values. 8) Consider web workers for heavy validation. Monitor render count with DevTools.
React Hook Form's uncontrolled approach is usually sufficient for most performance needs.`
    });

    // ===================================================================
    // 🔹 TESTING
    // ===================================================================

    allQuestions.push({
      question: "What's your testing strategy for React components? How do you structure unit vs integration tests?",
      answer: `Strategy: Test behavior, not implementation. Unit tests: individual components in isolation, pure functions, custom hooks.
Integration tests: user flows, component interactions, API integration. Use Testing Library's user-centric queries (getByRole over getByTestId).
Test user interactions, not internal state. Mock external dependencies. Follow testing trophy: many integration tests, some unit tests, few E2E.
Write tests that resemble how users interact with app. Test accessibility and error states.`
    });

    allQuestions.push({
      question: "How do you test async behavior, side effects, and API calls in React components?",
      answer: `Use waitFor for async updates, findBy queries for elements that appear after async operations. Mock fetch/axios with msw (Mock Service Worker)
for realistic API mocking. Test loading states, success states, error states. Use act() when testing hooks directly. For useEffect: test the result,
not that effect ran. Clean up timers and subscriptions in tests. Consider React Testing Library's async utilities. Test race conditions and cleanup
with rapid unmounting.`
    });

    allQuestions.push({
      question: "What's your approach to mocking in React tests? How do you mock modules, components, and hooks?",
      answer: `Use jest.mock() for module mocks, with __mocks__ directory for consistent mocks. Mock third-party components that aren't relevant to test.
For hooks: mock custom hooks, test built-in hooks indirectly through component behavior. Use jest.spyOn for partial mocks. MSW for API mocking -
intercepts network level. Avoid over-mocking - it makes tests brittle. Mock implementation details, not behavior. Consider dependency injection
for testability. Test with realistic data when possible.`
    });

    allQuestions.push({
      question: "How do you test custom hooks? What patterns ensure hooks are testable?",
      answer: `Use @testing-library/react-hooks renderHook utility. Test hooks behavior in isolation - inputs produce expected outputs. Test side effects
like API calls. Test cleanup by unmounting. Verify re-render behavior with rerender function. Make hooks testable by: accepting dependencies as
parameters, avoiding direct DOM access, returning stable references, keeping pure logic separate. Consider testing hooks through components that use
them for integration coverage. Test edge cases and error scenarios.`
    });

    allQuestions.push({
      question: "What role does E2E testing play in your React testing strategy? How do you balance different test types?",
      answer: `E2E tests critical user paths through entire app with tools like Cypress or Playwright. Cover: authentication flows, checkout processes,
critical business flows. Balance: E2E tests are slow and brittle but catch integration issues. Follow testing trophy: few E2E (critical paths),
many integration (component interactions), some unit (pure logic). E2E for business-critical flows, integration for most UI behavior, unit for
complex utilities. Run E2E in CI before deploy. Mock external services in E2E for reliability.`
    });

    // ===================================================================
    // 🔹 BUILD & TOOLING
    // ===================================================================

    allQuestions.push({
      question: "Compare modern build tools for React (Vite, Webpack, esbuild, Turbopack). When would you choose each?",
      answer: `Vite: fast HMR with native ESM, great DX, best for new projects, instant server start. Webpack: mature, powerful, extensive ecosystem,
better for complex builds with specific needs. esbuild: extremely fast bundler, good for libraries. Turbopack: new, incremental, designed for large
apps. Choose Vite for most new projects (fast, simple). Webpack if you need specific loaders/plugins. esbuild for build performance. Consider
framework defaults (Next.js uses Turbopack/Webpack).`
    });

    allQuestions.push({
      question: "How do you configure TypeScript for a React project? What compiler options are most important?",
      answer: `Key options: strict: true for type safety, jsx: 'react-jsx' (React 17+) or 'react', target: 'ES2020' or newer, module: 'ESNext',
moduleResolution: 'bundler' or 'node', esModuleInterop: true, skipLibCheck: true for faster builds, paths for aliases. Include lib: ['DOM',
'DOM.Iterable', 'ESNext']. Configure include/exclude properly. Use project references for monorepos. Enable sourceMap for debugging. Consider
isolatedModules for build tools. Keep tsconfig strict for best type safety.`
    });

    allQuestions.push({
      question: "What's your approach to linting and code formatting in React projects? How do you configure ESLint?",
      answer: `ESLint for code quality, Prettier for formatting. Use @typescript-eslint for TypeScript, eslint-plugin-react, eslint-plugin-react-hooks
for React rules. Key rules: react-hooks/exhaustive-deps, no-unused-vars, explicit function return types. Integrate with editor for instant feedback.
Run in CI. Use eslint-config-prettier to disable conflicting rules. Configure husky for pre-commit hooks. Use lint-staged to run only on changed
files. Share config across team. Consider Biome as faster alternative.`
    });

    allQuestions.push({
      question: "How do you manage environment variables and configuration in React applications?",
      answer: `Use .env files with REACT_APP_ prefix (CRA) or VITE_ prefix (Vite). Never commit secrets. Use .env.local for local overrides. Different
files for environments: .env.development, .env.production. Use process.env.VARIABLE or import.meta.env.VARIABLE. Validate required env vars at
startup. Type env vars with TypeScript declaration files. Consider build-time vs runtime config. For sensitive data, use backend proxy. Document
required env vars in .env.example.`
    });

    allQuestions.push({
      question: "What's your approach to managing dependencies and handling updates in React projects?",
      answer: `Use npm/yarn/pnpm for package management. Pin exact versions for libraries, allow patch updates for tools. Regular updates: use dependabot/renovatebot
for automated PRs. Audit with npm audit, fix vulnerabilities. Check bundle impact of new deps. Use peer dependencies appropriately. Consider bundle size
impact. Keep React ecosystem deps in sync. Use package.json scripts for common tasks. Lock file committed to repo. Consider npm workspaces for monorepos.
Review changelogs before major updates.`
    });

    // ===================================================================
    // 🔹 ARCHITECTURE & DESIGN
    // ===================================================================

    allQuestions.push({
      question: "How do you structure a large React application? What's your approach to folder organization?",
      answer: `Feature-based structure: group by feature/domain, not file type. Each feature has components/, hooks/, utils/, types/. Shared code in
common/ or shared/. Top level: features/, shared/, pages/, layouts/. Colocate tests with code. Use index files for clean imports. Keep related code
close. Consider domain-driven design. Separate business logic from UI. Use barrel exports sparingly (affects tree shaking). Structure should make
feature boundaries clear. Scale from simple to complex as needed.`
    });

    allQuestions.push({
      question: "Explain component composition patterns: compound components, render props, HOCs. When do you use each?",
      answer: `Compound components: components that work together, share implicit state (Select, Option). Use for APIs with multiple related components.
Render props: pass rendering logic as prop. Use for behavior reuse with different UI. HOCs: wrap components to add behavior. Use for cross-cutting
concerns. Modern approach: prefer hooks and composition over HOCs and render props - cleaner syntax, better type inference. HOCs still useful for
legacy code or when hooks don't fit. Compound components great for complex UI patterns.`
    });

    allQuestions.push({
      question: "How do you design component APIs? What makes a component interface intuitive and flexible?",
      answer: `Design principles: reasonable defaults, render props for customization, compound components for complex UIs, controlled + uncontrolled
modes, clear prop names, TypeScript for documentation, composition over configuration. Make common cases easy, complex cases possible. Avoid boolean
props, use enums. Use children for content. Provide escape hatches. Keep public API minimal. Follow single responsibility. Document with JSDoc.
Consider as prop for polymorphic components. Test with different prop combinations.`
    });

    allQuestions.push({
      question: "What's your approach to API integration architecture in React applications?",
      answer: `Architecture: separate data layer from UI. Use React Query/SWR for server state, context/Zustand for client state. Organize by feature:
each feature has api.ts with typed endpoints. Use TypeScript to generate types from OpenAPI/GraphQL schema. Implement interceptors for auth, error
handling. Create custom hooks wrapping queries (useUser, usePosts). Handle loading, error, empty states consistently. Implement optimistic updates.
Consider GraphQL with Apollo for complex data requirements. Keep business logic in custom hooks, not components.`
    });

    allQuestions.push({
      question: "How do you handle error states and loading states consistently across an application?",
      answer: `Patterns: 1) Centralized error boundaries for unexpected errors. 2) Error components for expected errors. 3) Loading skeletons matching
content shape. 4) Global loading state for navigation. 5) Inline loading for actions. Create reusable components: ErrorMessage, LoadingSpinner,
Skeleton. Use React Query for automatic loading/error states. Context for global error handling. Toast notifications for action feedback. Document
error cases. Test error scenarios. Provide recovery actions (retry, contact support). Consistent UX across app.`
    });

    // ===================================================================
    // 🔹 ADVANCED & OPINIONATED
    // ===================================================================

    allQuestions.push({
      question: "Compare SSR, CSR, SSG, and ISR. When would you use each rendering strategy?",
      answer: `CSR: client renders everything, fast deploys, poor SEO/initial load. Use for authenticated apps, dashboards. SSR: server renders on request,
good SEO, personalized content, slower TTFB. Use for dynamic content needing SEO. SSG: pre-render at build time, fastest, great SEO. Use for blogs,
docs, marketing. ISR: SSG + revalidation, best of both worlds. Use for mostly static content with periodic updates. Choose based on: SEO needs,
content update frequency, personalization requirements. Combine strategies in single app.`
    });

    allQuestions.push({
      question: "Explain React Server Components. How do they differ from traditional React components?",
      answer: `Server Components run only on server, send rendered UI to client, don't bundle to client, can directly access backend resources. Traditional
components bundle to client, run in browser. Benefits: reduced bundle size, direct database access, automatic code splitting, better performance.
Restrictions: no useState/useEffect, no event handlers, can't use browser APIs. Use for: data fetching, layouts, static content. Client components
for interactivity. Composition: Server Components can import Client Components but not vice versa. Next.js 13+ app directory uses this model.`
    });

    allQuestions.push({
      question: "What's your view on TypeScript in React? What are the trade-offs between type safety and development speed?",
      answer: `TypeScript adds type safety, better IDE support, catches errors at compile time, self-documenting code, better refactoring. Trade-offs:
initial setup time, learning curve, verbose for simple cases, compilation step. Benefits outweigh costs for medium+ projects and teams. Start strict
and stay strict. Use inference where possible. Don't fight the type system. Invest in good types upfront - saves debugging time later. For small
prototypes, plain JS is fine. For production apps, TypeScript is worth it.`
    });

    allQuestions.push({
      question: "How do you approach accessibility in React applications? What tools and patterns do you use?",
      answer: `Patterns: semantic HTML, ARIA labels where needed, keyboard navigation, focus management, skip links, form labels, alt text, color contrast.
Tools: eslint-plugin-jsx-a11y, axe DevTools, Lighthouse audits, screen reader testing. React-specific: manage focus on route change, announce dynamic
content with aria-live, use React Focus Lock for modals. Test with keyboard only. Use role, aria-label, aria-describedby appropriately. Consider
@reach-ui or Radix UI for accessible primitives. Make accessibility first-class, not afterthought.`
    });

    allQuestions.push({
      question: "What's your approach to monitoring and observability in production React applications?",
      answer: `Monitor: error tracking (Sentry), performance monitoring (Web Vitals, Lighthouse), user analytics (Amplitude), session replay (LogRocket).
Implement: error boundaries with error reporting, performance marks, custom metrics, user feedback mechanisms. Track: LCP, FID, CLS, page load times,
API latency, error rates. Use RUM (Real User Monitoring) for actual user experience. Set up alerts for critical metrics. Dashboard for key metrics.
Correlate errors with releases. Source maps for stack traces. Consider feature flags for gradual rollouts.`
    });

    allQuestions.push({
      question: "How do you balance developer experience (DX) with user experience (UX) in React applications?",
      answer: `Good DX enables good UX - maintainable code delivers better products faster. Invest in: type safety, testing, linting, documentation,
consistent patterns. Use tools that improve both: TypeScript catches errors (DX) before users see them (UX), hot reload speeds development (DX)
leading to faster iterations (UX). Don't sacrifice UX for DX: bundle size matters more than convenience, performance over fancy abstractions.
Find balance: use libraries that provide good DX without hurting UX (React Query, Tailwind), optimize builds, measure what matters.`
    });

    allQuestions.push({
      question: "What are micro-frontends and when would you use this architecture in React applications?",
      answer: `Micro-frontends split UI into independently deployable pieces, each owned by different teams. Approaches: iframes, Web Components,
Module Federation, runtime integration. Benefits: team autonomy, independent deploys, technology diversity, incremental upgrades. Costs: complexity,
duplication, coordination overhead, performance. Use when: very large apps, multiple teams, need for independent releases, legacy migration. For
most apps, monolith is simpler. Consider module federation for true micro-frontends. Requires strong governance and contracts between teams.`
    });

    allQuestions.push({
      question: "How do you handle design systems and theming in React applications?",
      answer: `Approaches: 1) CSS-in-JS (styled-components, emotion) with theme provider. 2) CSS variables with context for switching. 3) Tailwind with
theme config. 4) Component library (Chakra UI, MUI) with custom theme. Implement: design tokens (colors, spacing, typography), theme context, system
components, consistent spacing scale. Support dark mode with prefers-color-scheme. Document in Storybook. Ensure consistency across app. Consider
component variants over one-off styling. Build on top of existing systems. Make theming part of architecture from start.`
    });

    setQuestions(allQuestions);
  }, []);

  return (
    <div className="questions-container">
      <h1>React/TypeScript Senior Interview Questions</h1>
      <p>Total Questions: {questions.length}</p>

      {questions.map((q, index) => (
        <div key={index} className="question-block">
          <h3>Question {index + 1}</h3>
          <p className="question">{q.question}</p>
          <div className="answer">
            <strong>Answer:</strong> {q.answer}
          </div>
        </div>
      ))}
    </div>
  );
};

// ===================================================================
// CODE EXAMPLES
// ===================================================================

// Example: Discriminated Union for API States
type ApiState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: Error };

function useApiData<T>(url: string): ApiState<T> {
  const [state, setState] = useState<ApiState<T>>({ status: 'idle' });

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    const fetchData = async () => {
      setState({ status: 'loading' });
      try {
        const response = await fetch(url, { signal: controller.signal });
        const data = await response.json();
        if (!cancelled) {
          setState({ status: 'success', data });
        }
      } catch (error) {
        if (!cancelled && error instanceof Error) {
          setState({ status: 'error', error });
        }
      }
    };

    fetchData();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [url]);

  return state;
}

// Example: Generic Component
interface ListProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  keyExtractor: (item: T) => string | number;
}

function List<T>({ items, renderItem, keyExtractor }: ListProps<T>) {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={keyExtractor(item)}>
          {renderItem(item, index)}
        </li>
      ))}
    </ul>
  );
}

// Example: Custom Hook with TypeScript
interface UseDebounceOptions {
  delay?: number;
}

function useDebounce<T>(value: T, options: UseDebounceOptions = {}): T {
  const { delay = 500 } = options;
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}

// Example: Compound Components Pattern
interface TabsContextValue {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const TabsContext = createContext<TabsContextValue | undefined>(undefined);

function Tabs({ children, defaultTab }: { children: React.ReactNode; defaultTab: string }) {
  const [activeTab, setActiveTab] = useState(defaultTab);

  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      {children}
    </TabsContext.Provider>
  );
}

function TabList({ children }: { children: React.ReactNode }) {
  return <div role="tablist">{children}</div>;
}

function Tab({ id, children }: { id: string; children: React.ReactNode }) {
  const context = useContext(TabsContext);
  if (!context) throw new Error('Tab must be used within Tabs');

  const isActive = context.activeTab === id;

  return (
    <button
      role="tab"
      aria-selected={isActive}
      onClick={() => context.setActiveTab(id)}
    >
      {children}
    </button>
  );
}

function TabPanel({ id, children }: { id: string; children: React.ReactNode }) {
  const context = useContext(TabsContext);
  if (!context) throw new Error('TabPanel must be used within Tabs');

  if (context.activeTab !== id) return null;

  return <div role="tabpanel">{children}</div>;
}

Tabs.List = TabList;
Tabs.Tab = Tab;
Tabs.Panel = TabPanel;

// Example: Performance Optimization
interface ExpensiveComponentProps {
  data: string[];
  onItemClick: (item: string) => void;
}

const ExpensiveComponent = memo<ExpensiveComponentProps>(({ data, onItemClick }) => {
  const processedData = useMemo(() => {
    return data.map(item => item.toUpperCase()).sort();
  }, [data]);

  const handleClick = useCallback((item: string) => {
    onItemClick(item);
  }, [onItemClick]);

  return (
    <div>
      {processedData.map(item => (
        <div key={item} onClick={() => handleClick(item)}>
          {item}
        </div>
      ))}
    </div>
  );
});

ExpensiveComponent.displayName = 'ExpensiveComponent';

export default ReactTypeScriptQuestions;
