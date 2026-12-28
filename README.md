# Buyside

A mobile app that teaches software engineers how the buy side works.

```bash
bun install
bun run start     # then press a for Android
bun run check     # types, formatting, lint and tests
```

- `src/app/`: screens (lesson list and lesson player)
- `src/lessons/`: lesson content, in learning order in `index.ts`
- `src/progress.ts`: finished steps, saved on the device

To add a lesson, write its steps and sources in a file under `src/lessons/`, then replace its `planned(...)` entry in `index.ts`.
