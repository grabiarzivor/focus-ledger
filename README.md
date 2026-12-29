# Focus Ledger

A lightweight, local-first study planner with a focus timer and a task checklist. Built with browser APIs and Node.js, with no external dependencies.

## Run locally

Install Node.js 18 or newer, then run:

```sh
npm start
```

Open http://127.0.0.1:4173 in your browser. Set the `PORT` environment variable to use a different port.

## Features

- Choose a 15, 25, or 45 minute focus session.
- Start, pause, resume, and reset the timer.
- Add, complete, and remove tasks.
- Tasks are saved in browser local storage. Clearing site data removes them.
- Keyboard-accessible controls and a responsive layout.

## Tests

```sh
npm test
```

The tests cover task validation, time calculations, formatting, and progress summaries.

## Project structure

- `core.mjs` contains pure task and timer helpers.
- `app.mjs` connects the interface to browser storage and timer controls.
- `server.mjs` serves the local interface.
- `test/` contains automated tests.

## Contributing

Bug reports and focused improvements are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT. See [LICENSE](LICENSE).
