# Angular Architecture with Signal Store

This project demonstrates an advanced Angular application architecture with modern best practices.

## Features

- ✅ **Angular 21.1.1** - Latest Angular version with standalone components
- 🎨 **Tailwind CSS** - Utility-first CSS framework for styling
- 🔧 **Biome.js** - Fast linting and formatting
- 📦 **NGRX Signal Store** - Modern state management solution
- 🗄️ **Entity Adapter** - Efficient entity state management
- 🌐 **Multi-language support (i18n)** - English, German, and Spanish translations
- 🔐 **OIDC Authentication** - Secure authentication integration with angular-oauth2-oidc
- 📚 **Example components** - Todo and User management demos

## Prerequisites

- Node.js 20.x or higher
- npm 10.x or higher

## Installation

1. Clone the repository:
```bash
git clone https://github.com/danielzenzen/angular-architecture-signal.git
cd angular-architecture-signal
```

2. Install dependencies:
```bash
npm install
```

## Development

To start a local development server:

```bash
npm start
```

Navigate to `http://localhost:4200/`. The application will automatically reload when you modify source files.

## Available Scripts

- `npm start` - Start the development server
- `npm run build` - Build the project for production
- `npm run watch` - Build in watch mode for development
- `npm test` - Run unit tests
- `npm run lint` - Run Biome.js linting
- `npm run lint:fix` - Fix linting issues automatically
- `npm run format` - Format code with Biome.js

## Project Structure

```
src/
├── app/
│   ├── auth/               # OIDC authentication
│   │   ├── auth.config.ts  # Auth configuration
│   │   ├── auth.service.ts # Auth service
│   │   └── auth.guard.ts   # Route guard
│   ├── components/         # Feature components
│   │   ├── todo-demo/      # Todo demo with Signal Store
│   │   └── user-demo/      # User demo with Entity Adapter
│   ├── store/              # State management
│   │   ├── todo.store.ts   # Todo Signal Store
│   │   └── user.store.ts   # User Entity Store
│   ├── app.config.ts       # App configuration
│   ├── app.routes.ts       # Routing configuration
│   ├── app.ts              # Root component
│   └── app.html            # Root template
├── main.ts                 # Application entry point
└── styles.css              # Global styles

public/
├── i18n/                   # Translation files
│   ├── en.json             # English translations
│   ├── de.json             # German translations
│   └── es.json             # Spanish translations
└── silent-refresh.html     # OIDC silent refresh
```

## Architecture Patterns

### 1. NGRX Signal Store

The project uses NGRX Signal Store for reactive state management:

```typescript
export const TodoStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed(({ todos }) => ({
    todosCount: computed(() => todos().length),
  })),
  withMethods((store) => ({
    addTodo(title: string) {
      patchState(store, (state) => ({ todos: [...state.todos, newTodo] }));
    },
  })),
);
```

### 2. Entity Adapter

Entity management with built-in CRUD operations:

```typescript
export const UserStore = signalStore(
  { providedIn: 'root' },
  withEntities<User>(),
  withMethods((store) => ({
    addUser(user: User) {
      patchState(store, addEntity(user));
    },
  })),
);
```

### 3. i18n Support

Multi-language support using ngx-translate:

```typescript
// In template
{{ 'app.title' | translate }}

// In component
switchLanguage(lang: string) {
  this.translate.use(lang);
}
```

### 4. OIDC Authentication

Secure authentication with OAuth2/OIDC:

```typescript
// Auth service
login() {
  this.oauthService.initLoginFlow();
}

// Auth guard
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  return authService.isAuthenticated();
};
```

## Configuration

### OIDC Configuration

Update `src/app/auth/auth.config.ts` with your identity provider settings:

```typescript
export const authConfig: AuthConfig = {
  issuer: 'https://your-identity-provider.com/realms/your-realm',
  clientId: 'angular-app',
  scope: 'openid profile email',
  // ... other settings
};
```

### Tailwind CSS

Customize Tailwind in `tailwind.config.js`:

```javascript
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {},
  },
};
```

### Biome.js

Configure linting and formatting in `biome.json`:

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

## Building for Production

Build the project:

```bash
npm run build
```

The build artifacts will be stored in the `dist/angular-app` directory.

## Testing

Run unit tests with Vitest:

```bash
npm test
```

## Code Quality

The project uses Biome.js for linting and formatting:

```bash
# Check code quality
npm run lint

# Auto-fix issues
npm run lint:fix

# Format code
npm run format
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Resources

- [Angular Documentation](https://angular.dev)
- [NGRX Signal Store](https://ngrx.io/guide/signals)
- [Tailwind CSS](https://tailwindcss.com)
- [Biome.js](https://biomejs.dev)
- [ngx-translate](https://github.com/ngx-translate/core)
- [angular-oauth2-oidc](https://github.com/manfredsteyer/angular-oauth2-oidc)


## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
