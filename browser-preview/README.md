# OpenHuman · Agent Insights preview

[Open the preview](https://openhuman-insights.vercel.app) · [Original sample](../app/src/pages/dev/AgentInsightsPreview.tsx) · [GPLv3](../LICENSE)

A standalone adaptation of TinyHumans’ OpenHuman sample at `8509c8c6`. The preview shows two fixed agent timelines and a source panel. There is no live model, account, tool execution, analytics or connection to the desktop Rust service.

Using Node 24, npm and Info-ZIP `zip`, from **inside `browser-preview/`** in a clean checkout of this branch:

```sh
npm ci --ignore-scripts
npm run build
python3 -m http.server 8080 --directory dist
```

The build uses selected unmodified TSX components and sample data from this checkout, an isolated entry point, English labels and a light theme. See [source notes](source-README.md) for details. Serve only `dist/`, including `source.zip`, licensing and notices. The Vercel project is `openhuman-insights`; publishing is manual.
