<img src="assets/images/icon.png" width="96" alt="Buyside app icon">

# Buyside

A mobile app that teaches software engineers how the buy side works: the hedge funds and asset managers that invest money, and the systems that keep track of it.

You don't need a finance background. Each lesson explains one idea in plain words, works through it with real numbers or code, then asks you to predict a result, find a bug or choose a design.

| Lessons                                                                                 | Overview                                                                                      | Step                                                                                     |
| --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| <img src="docs/home.png" width="240" alt="Lesson list with a card for the next lesson"> | <img src="docs/lesson.png" width="240" alt="Steps and sources of the Security master lesson"> | <img src="docs/step.png" width="240" alt="A quiz about date ranges, answered correctly"> |

## Lessons

**Foundations**

1. Firms, roles and fees
2. Instruments
3. Security master

**From order to fund value**

4. Orders and fills
5. Allocation and settlement
6. Positions and P&L
7. Corporate actions and FX
8. NAV and returns
9. Books and reconciliation

**From idea to portfolio**

10. Point-in-time data
11. Statements and valuation
12. Sizing, exposure and limits
13. Risk, performance and attribution

**Putting it together**

14. Regulation and records
15. Capstone: a mini portfolio system

Every lesson lists its sources. Companies such as Acme, and the trades and code, are made up for teaching. Rules are mainly for the US and were checked on 29 December 2026, so look up the current ones before relying on them. Nothing here is investment advice.

## Run it

You need [Bun](https://bun.sh) and either an Android emulator or a phone with [Expo Go](https://expo.dev/go).

```bash
git clone https://github.com/sagar-dwivedi/buyside.git
cd buyside
bun install
bun run start
```

Press `a` to open the Android emulator, or scan the QR code with your phone. The app has been tested on Android, but not yet on iOS.

Progress is saved on the device. There is no account and no server.

## Work on it

```bash
bun run check   # types, formatting, lint and tests
```

| Path              | What's there                                   |
| ----------------- | ---------------------------------------------- |
| `src/app/`        | Screens: lesson list, lesson overview and step |
| `src/components/` | Quiz, code block, rows and progress bar        |
| `src/lessons/`    | Lesson content, with the order in `index.ts`   |
| `src/progress.ts` | Finished steps, saved with `expo-sqlite`       |
| `src/links.ts`    | Links between screens                          |

Built with Expo SDK 58, Expo Router and TypeScript.

### Add a lesson

1. Create a file in `src/lessons/` that exports a `Lesson`. The types are in `types.ts`.
2. Give each step at most one quiz, and list at least one source.
3. Add the lesson to a section in `src/lessons/index.ts`.

After release, don't change a lesson's `id`, and add new steps at the end. Saved progress depends on both.

### Release a version

1. Update `version` in `app.json` and commit it.
2. Push a matching tag: `git tag v1.0.1 && git push origin main v1.0.1`.

GitHub Actions then builds the APK on Expo and attaches it to a new release. It needs an `EXPO_TOKEN` secret in the `release` environment: `gh secret set EXPO_TOKEN --env release`.

## License

[MIT](LICENSE)
