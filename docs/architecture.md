# Game Architecture

Realmwright is starting as a modern single-page browser strategy game. The
first slice focuses on a clean front-end architecture and a login flow that can
later connect to real accounts, sessions, and persistent world state.

## Current stack

- **Vite** for fast local development and production bundling.
- **React 19** for component-driven UI.
- **TypeScript** with strict checking for shared contracts.
- **Tailwind CSS 4** for utility-first styling and design tokens.
- **ESLint flat config** for static analysis.

## Source layout

```text
src/
  app/                 Application shell, global styles, providers, routing
  features/auth/       Login, registration, sessions, account recovery
  game/                Core game domain types, rules, starter data
  shared/              Cross-feature UI, utilities, hooks, services
```

The current implementation includes `app`, `features/auth`, and `game`.
`shared` should be introduced when the first reusable primitive crosses feature
boundaries.

## Near-term slices

1. **Authentication API boundary**
   - Replace the mock login handoff with an API client.
   - Add session persistence and validation.
   - Define account, commander, and realm ownership contracts.

2. **Command dashboard**
   - Show resources, population, military readiness, active construction, and
     turn status after login.
   - Keep display components separate from simulation rules.

3. **World simulation**
   - Model provinces, resources, buildings, units, and tick/turn resolution.
   - Keep deterministic rule functions in `src/game` so they can be tested
     independently from React.

4. **Backend and persistence**
   - Add a server boundary once gameplay contracts stabilize.
   - Store accounts, sessions, realm state, orders, and world events.

## Design principles

- Keep domain rules independent from rendering.
- Treat account/session contracts as typed boundaries.
- Prefer deterministic simulation functions for turn resolution.
- Build each gameplay surface as a vertical feature slice.
