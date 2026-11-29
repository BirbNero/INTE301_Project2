# Project memory

## Product intent & audience

- **Presentation LMS**: mobile app for students to store, organize, and access academic presentation files.
- Beginner developer owner — prioritize clear organization, maintainability, and simplicity.

## Brand personality & voice

- Academic productivity aesthetic: clean, modern, minimal, professional.
- Straightforward explanations; folder structure and file purposes documented after implementation.

## Visual design & UX direction

- **Colors**: deep maroon primary, crisp white neutrals/surfaces, golden yellow secondary accent. Defined in `constants/colors.ts`.
- **Theme**: centralized in `constants/theme.ts` — 8px spacing system, consistent radii, typography, shadows.
- Rounded cards, clear icons, readable text. Mobile-first layouts.
- Avoid excessive gradients and unnecessary decorations.
- Icons via `lucide-react-native`.

## Decisions, constraints & rationale

- **Stack**: Expo SDK 58, React Native 0.88, TypeScript, Expo Router. Supabase deferred (auth, PostgreSQL, file storage) — not yet integrated.
- **Must be genuine mobile app**: no Next.js, no web app/PWA, no HTML elements. Use RN components only. Compatible with Expo Go.
- **Navigation**: bottom tabs for Home, My Files, Profile. Auth screens (login, register) kept separate via `(auth)` group outside tabs. Home tab uses nested stack so Upload opens as full screen with back button.
- **Folder structure**:
  - `app/(auth)/` — login, register
  - `app/(tabs)/` — home (index dashboard + upload), files, profile
  - `components/ui/` — Button, Input, Card primitives
  - `components/` — Header, PresentationItem, SearchBar, StatCard, EmptyState
  - `constants/` — colors, theme
  - `data/sampleData.ts` — realistic sample presentations (8 files, 8 subjects) + user
  - `types/index.ts` — Presentation, User, Subject types
- **Initial route** set to auth in `app.json`.
- Realistic sample data only; no fake backend functionality.
- Reusable components; screens and components in separate files; avoid unnecessary packages.
- Typecheck and build pass clean.

## Open questions & assumptions

- Supabase integration (auth, database, storage) pending explicit user request.
- Real file picking (`expo-document-picker`) deferred to storage integration; Upload screen currently simulates selection.
- Auth flow currently frontend-only (no real credential validation).
- No real logout/backend state; logout returns to login screen via navigation only.