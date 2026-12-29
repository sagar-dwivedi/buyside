<p align="center">
  <img src="docs/banner.png" alt="Buyside: how hedge funds and asset managers work, for software engineers">
</p>

<h1 align="center">Buyside</h1>

<p align="center">
  A mobile course that teaches software engineers how hedge funds and asset managers work.
</p>

<p align="center">
  <a href="https://github.com/sagar-dwivedi/buyside/releases/latest"><img src="https://img.shields.io/github/v/release/sagar-dwivedi/buyside?color=17614A" alt="Latest release"></a>
  <a href="https://github.com/sagar-dwivedi/buyside/actions/workflows/check.yml"><img src="https://github.com/sagar-dwivedi/buyside/actions/workflows/check.yml/badge.svg?branch=main" alt="Check status"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-17614A" alt="MIT license"></a>
</p>

<p align="center">
  <a href="https://github.com/sagar-dwivedi/buyside/releases/latest"><b>Download for Android</b></a> ·
  <a href="#curriculum">Curriculum</a> ·
  <a href="#run-it">Run it</a> ·
  <a href="#development">Development</a>
</p>

## Overview

The buy side is the part of finance that invests money: hedge funds, asset managers and the systems that keep track of what they own. Buyside explains it from an engineer's point of view, through data models, edge cases and worked numbers. No finance background is needed.

- **Learn by doing.** Every step ends with a quiz: predict a result, find a bug or choose a design.
- **Real numbers and code.** Ideas are worked through with trades, tables and queries.
- **Sourced.** Every lesson lists the references behind it.
- **Offline and private.** No account and no server. Progress stays on the device.
- **Light and dark mode.** The app follows the system setting.

## Screenshots

| Lessons                                                                                 | Overview                                                                                      | Step                                                                                     |
| --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| <img src="docs/home.png" width="240" alt="Lesson list with a card for the next lesson"> | <img src="docs/lesson.png" width="240" alt="Steps and sources of the Security master lesson"> | <img src="docs/step.png" width="240" alt="A quiz about date ranges, answered correctly"> |

## Install on Android

1. On your phone, download the `.apk` file from the [latest release](https://github.com/sagar-dwivedi/buyside/releases/latest).
2. Open it. Android will ask you to allow installs from your browser or file manager, because the app is not on Google Play.

There is no iOS release yet.

## Curriculum

15 lessons in four sections, meant to be taken in order.

| Lesson                                | What you'll be able to do                                                                 |
| ------------------------------------- | ----------------------------------------------------------------------------------------- |
| **Foundations**                       |                                                                                           |
| 1. Firms, roles and fees              | Know who does what in a fund, and how it gets paid.                                       |
| 2. Instruments                        | Separate what a holding is worth from the exposure it creates.                            |
| 3. Security master                    | Identify a security correctly on any date.                                                |
| **From order to fund value**          |                                                                                           |
| 4. Orders and fills                   | Handle duplicate, late and corrected messages.                                            |
| 5. Allocation and settlement          | Split a block trade across funds and date its settlement.                                 |
| 6. Positions and P&L                  | Turn a list of trades into a position, and split its profit into realized and unrealized. |
| 7. Corporate actions and FX           | Apply splits, dividends and currency moves without creating fake P&L.                     |
| 8. NAV and returns                    | Calculate what a fund is worth and how it performed.                                      |
| 9. Books and reconciliation           | Explain why two records of the same position disagree.                                    |
| **From idea to portfolio**            |                                                                                           |
| 10. Point-in-time data                | Query only what was known on a given date.                                                |
| 11. Statements and valuation          | Read a discounted cash flow model critically.                                             |
| 12. Sizing, exposure and limits       | Turn a view into an order that passes its checks.                                         |
| 13. Risk, performance and attribution | Say what a risk number shows, and what it can’t.                                          |
| **Putting it together**               |                                                                                           |
| 14. Regulation and records            | Separate rules in force from proposals.                                                   |
| 15. Capstone: a mini portfolio system | Trace one idea from research to a reconciled NAV.                                         |

## Run it

You need [Bun](https://bun.sh) and either an Android emulator or a phone with [Expo Go](https://expo.dev/go).

```bash
git clone https://github.com/sagar-dwivedi/buyside.git
cd buyside
bun install
bun run start
```

Press `a` to open the Android emulator, or scan the QR code with your phone. The app has been tested on Android, but not yet on iOS.

## Development

Built with [Expo](https://expo.dev) SDK 58, React Native, Expo Router and TypeScript.

| Command          | What it does                                |
| ---------------- | ------------------------------------------- |
| `bun run start`  | Start the development server                |
| `bun run check`  | Check types, formatting and lint, then test |
| `bun run format` | Format every file with Prettier             |

### Project structure

| Path              | What's there                                   |
| ----------------- | ---------------------------------------------- |
| `src/app/`        | Screens: lesson list, lesson overview and step |
| `src/components/` | Quiz, code block, rows and progress bar        |
| `src/lessons/`    | Lesson content, with the order in `index.ts`   |
| `src/progress.ts` | Finished steps, saved with `expo-sqlite`       |
| `src/links.ts`    | Links between screens                          |

### Add a lesson

1. Create a file in `src/lessons/` that exports a `Lesson`. The types are in `types.ts`.
2. Give each step at most one quiz, and list at least one source.
3. Add the lesson to a section in `src/lessons/index.ts`.

After release, don't change a lesson's `id`, and add new steps at the end. Saved progress depends on both.

### Release a version

1. Update `version` in `app.json` and commit it.
2. Push a matching tag: `git tag v1.2.3 && git push origin main v1.2.3`.

GitHub Actions runs the checks, builds the APK on Expo and attaches it to a new release. It needs an `EXPO_TOKEN` secret in the `release` environment: `gh secret set EXPO_TOKEN --env release`.

## Contributing

Corrections are welcome, especially to the finance content. [Open an issue](https://github.com/sagar-dwivedi/buyside/issues) with a source, or send a pull request that passes `bun run check`.

## Disclaimer

Buyside is for education and is not investment advice. Companies such as Acme, and the trades and code, are made up for teaching. Rules are mainly for the US and were checked on 29 December 2026, so look up the current ones before relying on them.

## License

Released under the [MIT License](LICENSE).
