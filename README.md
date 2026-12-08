# Companion UI

A React UI component library with TypeScript types and shared styles.

## Usage

After installing the package, import the styles once in your application's entry point:

```tsx
import "companion-ui/globals.css";
import "companion-ui/index.css";
```

Import components where you use them:

```tsx
import { Card, Skeleton } from "companion-ui";

export function ProfileLoading() {
  return (
    <Card aria-busy="true">
      <Skeleton variant="circle" />
    </Card>
  );
}
```

## Development

- `npm run storybook` opens the component catalog.
- `npm test` runs the tests.
- `npm run build` generates the package in `lib/`.
