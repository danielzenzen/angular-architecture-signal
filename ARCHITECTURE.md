# Architecture Documentation

## Overview

This Angular application follows modern architectural patterns and best practices, leveraging the latest Angular features and ecosystem tools.

## Core Principles

### 1. Standalone Components
All components are standalone, eliminating the need for NgModules and making the application more modular and tree-shakeable.

### 2. Signal-Based Reactivity
The application uses Angular Signals for reactive state management, providing:
- Fine-grained reactivity
- Automatic change detection
- Better performance
- Simpler mental model

### 3. Type Safety
Full TypeScript coverage ensures type safety throughout the application.

## State Management

### NGRX Signal Store

We use NGRX Signal Store for managing application state. Benefits include:

- **Simplicity**: Less boilerplate than traditional Redux patterns
- **Type Safety**: Full TypeScript support
- **Reactivity**: Built on Angular Signals
- **Composability**: Easy to compose stores with features

#### Todo Store Example

```typescript
export const TodoStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed(({ todos }) => ({
    todosCount: computed(() => todos().length),
    completedCount: computed(() => todos().filter(t => t.completed).length),
  })),
  withMethods((store) => ({
    addTodo(title: string) {
      patchState(store, (state) => ({ 
        todos: [...state.todos, newTodo] 
      }));
    },
  })),
);
```

### Entity Adapter Pattern

For managing collections of entities, we use the Entity Adapter pattern:

- **Normalized State**: Entities stored by ID for efficient lookups
- **CRUD Operations**: Built-in add, update, remove operations
- **Computed Queries**: Filtering and searching capabilities
- **Performance**: Optimized for large collections

#### User Store Example

```typescript
export const UserStore = signalStore(
  { providedIn: 'root' },
  withEntities<User>(),
  withComputed(({ entities, filter }) => ({
    filteredUsers: computed(() => {
      return entities().filter(user => 
        user.name.includes(filter())
      );
    }),
  })),
);
```

## Internationalization (i18n)

### Runtime Translation

Using ngx-translate for runtime language switching:

- **Dynamic Loading**: Translation files loaded on demand
- **Multiple Languages**: Support for EN, DE, ES
- **Easy Extension**: Add new languages by creating JSON files
- **Type-Safe Keys**: Can be enhanced with typed translation keys

### Translation Structure

```json
{
  "app": {
    "title": "Angular Architecture with Signal Store"
  },
  "features": {
    "angular": {
      "title": "Angular 21.1.1"
    }
  }
}
```

## Authentication

### OIDC/OAuth2

Using angular-oauth2-oidc for authentication:

- **Standards-Based**: OAuth2 and OpenID Connect
- **Provider Agnostic**: Works with any OIDC provider
- **Silent Refresh**: Automatic token refresh
- **Session Management**: Built-in session checks

### Auth Flow

1. User initiates login
2. Redirected to identity provider
3. User authenticates
4. Redirected back with authorization code
5. Tokens exchanged and stored
6. Silent refresh maintains session

### Auth Guard

```typescript
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  if (authService.isAuthenticated()) {
    return true;
  }
  authService.login();
  return false;
};
```

## Styling

### Tailwind CSS

Utility-first CSS approach provides:

- **Rapid Development**: Pre-built utility classes
- **Consistency**: Design system baked in
- **Performance**: Purges unused CSS in production
- **Customization**: Easy to extend and customize

### Component Styling

```html
<div class="bg-white rounded-lg shadow-lg p-6">
  <h3 class="text-xl font-semibold text-gray-800 mb-4">
    Title
  </h3>
</div>
```

## Code Quality

### Biome.js

Fast and modern tooling for:

- **Linting**: Catch potential issues
- **Formatting**: Consistent code style
- **Import Sorting**: Organized imports
- **Performance**: Faster than ESLint + Prettier

### Configuration

```json
{
  "formatter": {
    "enabled": true,
    "indentStyle": "space",
    "indentWidth": 2
  },
  "linter": {
    "enabled": true,
    "rules": {
      "recommended": true
    }
  }
}
```

## Routing

### Functional Guards

Using functional guards instead of class-based guards:

```typescript
export const authGuard: CanActivateFn = (route, state) => {
  // Guard logic
};
```

### Route Configuration

```typescript
export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { 
    path: 'protected', 
    component: ProtectedComponent,
    canActivate: [authGuard]
  },
];
```

## Component Architecture

### Smart vs Presentational

- **Smart Components**: Connected to stores, handle business logic
- **Presentational Components**: Pure display components, receive data via inputs

### Signal-Based Communication

```typescript
// Parent component
export class ParentComponent {
  data = signal({ value: 'Hello' });
}

// Child component
export class ChildComponent {
  data = input.required<{ value: string }>();
}
```

## Build Optimization

### Production Build

- **Tree Shaking**: Removes unused code
- **Minification**: Reduces bundle size
- **AOT Compilation**: Ahead-of-time compilation
- **Lazy Loading**: Code splitting for routes

### Performance Considerations

- Use OnPush change detection where possible
- Lazy load routes and modules
- Optimize images and assets
- Use signals for fine-grained reactivity

## Testing Strategy

### Unit Tests

- Component testing with Vitest
- Store testing with mock state
- Service testing with mock dependencies

### Integration Tests

- Test component interactions
- Test routing behavior
- Test store integrations

## Security

### Best Practices

- **OIDC Authentication**: Industry standard auth
- **Token Storage**: Secure token handling
- **CSRF Protection**: Built into Angular
- **XSS Prevention**: Angular's sanitization
- **Content Security Policy**: Can be configured

## Scalability

### Modular Structure

- Feature-based folder structure
- Lazy loading for features
- Shared utilities and components
- Reusable stores

### Performance

- Signal-based fine-grained reactivity
- Efficient entity management
- Optimized change detection
- Minimal re-renders

## Future Enhancements

Potential improvements:

1. **Server-Side Rendering (SSR)**: Improve initial load time and SEO
2. **Progressive Web App (PWA)**: Offline support and installability
3. **Advanced Testing**: E2E tests with Playwright
4. **Monitoring**: Error tracking and analytics
5. **CI/CD**: Automated build and deployment
6. **Feature Flags**: Dynamic feature toggling
7. **API Layer**: Typed API clients with generated types
8. **Form Validation**: Advanced form handling with reactive forms

## Maintenance

### Updating Dependencies

```bash
# Check for updates
npm outdated

# Update Angular
ng update @angular/core @angular/cli

# Update other dependencies
npm update
```

### Adding New Features

1. Generate component: `ng g component features/new-feature`
2. Create store if needed: `features/new-feature.store.ts`
3. Add routing: Update `app.routes.ts`
4. Add translations: Update i18n JSON files
5. Add tests: Create `*.spec.ts` files

## Resources

- [Angular Signals Guide](https://angular.dev/guide/signals)
- [NGRX Signal Store Documentation](https://ngrx.io/guide/signals)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Biome.js Documentation](https://biomejs.dev/guides/getting-started/)
- [OAuth2/OIDC Specification](https://oauth.net/2/)
