# Context detail

A DSH bundle that adds a context strip above the message composer and a **Context** panel in the right sidebar.

## What you see

The strip prints the model window in use: a segmented bar, the percentage, `~used / window`, and the three family totals (system, tools, messages). Each total is a **labelled chip**, `Sistema 9,2K`, so a colour never appears on its own: the dot is the family's colour — the colour of its first row in the breakdown — the name says which family it is, and hovering the chip names the rows that make that family up and where the colour is reused. On the opposite side of the same row, a small **cache** chip prints the **prompt-cache hit of the last turn**, with the session rate beside it. Both the chip and the two hit rows in **Session token usage** colour their value and bar by the hit rate: red below 50 %, deep orange `#E85D04` from 50 to 60 %, orange `#FB8500` above 60 to 70 %, yellow above 70 to 80 %, lime above 80 to 90 %, and the theme's success green above 90 %. The row spans exactly the composer card, so the chip starts at the chat box's left edge and the context strip ends at its right edge: it derives that box from the host's own composer variables (`--dsh-composer-side-clearance`, `--dsh-composer-card-max-width`), the same ones the input card uses, so it stays aligned while the column, the sidebar or the width control changes size and needs no measured DOM. As the composer narrows the row gives up its parts in order — the `~used / window` figures first, then the session cache rate, then the family totals — and keeps the family **names** the longest, because the names are what make the colours readable. It does that from the composer's own width through a CSS container query, not from the window, so a wide composer keeps the names on a narrow window. Either control opens the **Context** tab in the right sidebar, creating the column when it is collapsed.

The panel adds:

- the occupancy headline, with a **control that switches between two drawings of the same window**: **Bar** (one segment per breakdown row, in list order and colour, exactly proportional) and **Boxes** (400 boxes, each worth the same number of tokens, each in the colour of the row it belongs to). The active view is a solid pill, not a colour change, so the control says which drawing is on screen at a glance; the choice is remembered for the next time the tab opens;
- **beside the control**, a second bar cuts the window into the three categories, in their own colours, and the **legend** under it prints each category with its share — in both drawings, so the three colours are never left unexplained;
- the **box grid** is the same composition quantised: forty columns of ten rows, every box in the colour of its row, so the grid and the bar agree on what each colour means. The caption under it prints how many tokens one box is worth (`1 cuadro = ~1,3K tokens`) and never a percentage; boxes of a row too small for even one box still get one, so every colour the bar paints is also on the grid;
- **the breakdown**, twelve rows that add up to the measured window:

  | Family | Rows |
  | --- | --- |
  | system | **system prompt** (the standing instructions, minus the MCP sections), **MCP server instructions** (one section per server, literal text), **custom agents** (agent, team and subagent sections), **system messages** (the replacement notices a changed prompt appends) |
  | tools | **MCP tools** and **system tools** — the definitions the request carried, split by server family |
  | messages | **messages** (only what you wrote), **agent responses** (text plus reasoning), **tool calls** (call arguments plus result content), **skills** (the skill catalog the harness appends), **harness notices** (`<system-reminder>` blocks and every other user-role message the harness writes, without the catalog), **checkpoints** (the compaction summaries that stay in context) |

  The twelve rows are **grouped by category** — one collapsible group per family, **open by default** — and each group header prints the same total the bar draws for that block, so collapsing a group leaves the three-category summary on screen. Two **accounting** rows follow them — **since cache** (the part of the newest request the provider billed as uncached input) and **free space** — and, outside the total, the **deferred** figures: tools the request declares but does not send in full. Every row carries its share of the window and a tooltip naming the source it was measured from. Each row owns one colour, and the bar segment, the row swatch and the label always share it, so position and colour identify the same row — and the boxes of the grid use that same colour. A category takes the colour of its first row, so its identity hue is always a colour its own segments paint. The twelve hues are spread around the wheel and checked pairwise: ΔE ≥ 27 on the dark palette and ≥ 23 on the light one, with at least 4.9:1 contrast against the panel background, and `light-dark()` follows the host's own colour scheme;
- the sections below the headline — tools, messages, system prompt, added notices, compactions, session usage and growth — each collapse from its title row and start **closed**; the title row keeps the section name and its measured size, so the whole panel opens as a short list;
- inside **tools**, the same catalog as a tree, so every tool shows where its size comes from. The section opens with the **two tool rows of the breakdown** (`Herramientas MCP`, `Herramientas DSH`) and the **two halves of the calls row** (`Llamadas (argumentos)`, `Llamadas (resultados)`), with the same names and numbers the main list prints. Each tree row prints **defs** (its share of the measured definition bucket), **total** (that definition plus the arguments and results its own calls added) and the share of the window:
  - **Herramientas MCP (n)** — the group row adds every server up; inside it, one row per server (`playwright (25)`) with its own two numbers, and inside the server one row per tool with its call and result counts;
  - **Herramientas DSH (n)** — one row per non-MCP tool, the tools DSH registers itself or through plugin packages, with the same two numbers and no extra nesting. Deferred tools are not part of either group: they are outside the window;
  - **skills (n) · system prompt** — the skill catalog closes the section for reference. A skill is not a tool, so its row prints only its size, the definition column stays empty, and the label says the size belongs to the system prompt, not to Tools. Expanding it lists every skill on the **same grid**, so the sizes keep lining up with the total column above;
- inside **messages**, the **six rows of the messages family**, with the same names and numbers the breakdown prints: `Tus mensajes`, `Respuestas del agente`, `Llamadas`, `Skills`, `Checkpoints` and `Avisos del harness`. This section deliberately keeps **one level**: the kind of message is already the finest attribution the log supports, the family grouping is printed above, and a category over it would only repeat that split. The two rows whose detail lives in Tools say so on the row (`· en Herramientas`), and a line under the hint reports how much of the responses is reasoning, which the breakdown counts inside that row;
- inside **system prompt**, the sections of the prompt grouped by **the part that wrote them**, the same tree shape as Tools: `tool`, `mcp`, `harness`, `deployment`, `context`, `ui`, `app` and `team` are the categories, and the elements under each are the individual sections (`pwsh`, `exa`, `identity`, `file-reference`, …). Every section lands in a category — an unknown prefix falls in `Otras secciones` instead of disappearing — and each category prints its size and share. The hint says which categories make up the `Prompt sistema` row and which have a row of their own (`Instrucciones MCP`, `Agentes`); the system notices are detailed under Added notices;
- **compactions** in a collapsible row that starts closed, with the count on the row and, per entry, the owning turn (or between turns), the **date and time** (short month and day, no year, in the page's language), the **size of the history the compaction replaced**, the **net saving** (replaced minus the summary it wrote), how many history items it removed, and the summary size. It opens with the `Checkpoints` row of the breakdown, same name and number, so the detail covers the row the main list prints. Compactions older than the loaded window are read from the session log, so reopening a long session still lists them; a compaction that finishes while the page is open is read again on its own, so it shows the same measured numbers as the ones before it without a reload;
- the **system prompt text**: the loaded window when it still carries it, otherwise the last version the session log recorded, and as a last resort the copy the panel saved for that session;
- **added notices**: the system messages the harness appends during a session (MCP instruction updates, mode notices), opened by the `Mensajes del sistema` row with the same name and number the breakdown prints, then grouped by origin with the block count and each group's share of the system bucket;
- **session token usage**: total input, uncached input, cache read, cache write, output, each with its share of the input, plus the **prompt-cache hit rate of the last turn and of the session**, each with a bar coloured by the hit-rate scale above;
- **context growth**: a sparkline of the prompt size of **every** request in the session, oldest to newest, with the request count and the turn count on the row and every request listed below it.

## Where the numbers come from

- `contextPressure`, `contextBreakdown` and `tokenUsage` from `@deepseek-ai/dsh-token-meter` give the measured totals: the three buckets, the provider-anchored prompt size and the durable usage.
- `useTrajectory()` supplies the complete tool catalog of the latest request — and the prompt text when the loaded window still carries it — plus the compaction requests inside the loaded window.
- `session/events` on the Client `session` Remote pages backwards through the durable log. One pass collects:
  - the **newest request header**, whose tool catalog carries the definitions, the MCP servers and the `deferLoading` flag of every tool, so the deferred figure is the schemas the request did not send;
  - every **`system/message`** node with its `source.sections` metadata, which names each prompt source, its order and the block it wrote; replaying those updates oldest first — `reset`, `active`, `retired`, `noticeIndex` — yields the sections that survive, so the system bucket is split per source instead of only main prompt versus notices;
  - the **`compaction/summary`** events with `shadowedTokenCount`, `shadowedSeqs` and the summarization call's own usage, which give both the replaced size and the net saving;
  - the **`subagent/catalog`** entries, the children the session registered;
  - the tool and message text that recuts the measured messages bucket: every call and result, the prompts you wrote, the harness notices (with the `<available_skills>` catalog measured inside them), the compaction checkpoints and the developer messages;
  - the provider usage sample of every step, which gives the last-turn cache hit, the "since cache" figure and the context-growth series.

  A subagent Session is not read through its own id: the Host refuses that address (`session/agent-busy`) and asks for the durable parent address instead, so the scan resolves it from the session controller — the binding the controller opens the log with, else the catalog copy, with `unknown` standing in for a mode that has not arrived yet — and reads the child's log through it. Only a controller that does not know the session leaves the plain id as the address.

  The scan folds those into per-tool, per-message and per-section totals, and tells user messages apart by their markers: a `<compacted-summary>` block makes a checkpoint, a `<system-reminder>` block makes a harness notice, anything else is a prompt you wrote. The panel watches the loaded window's compaction rows: when one is missing from the cached scan it reads the log again, which is what keeps every later compaction measured, and when the history moves past the turn the cached read measured it drops that read once per turn, so the per-turn cache hit, the tool rows and the messages split fill in instead of staying empty. A read that fails before the Remote or the session log is ready (a cold start, a resumed session) is retried with a growing delay. Those calls are read-only, cached and shared by the strip and the panel, and make no model request.

The bundle makes no model requests and adds nothing to the prompt, so it costs no tokens. Category totals are measured; the rows inside a family split that total in proportion to the character length of each part, which is why every row carries `~`. The families add up to the three measured buckets and the buckets add up to the window, so the twelve rows are a composition of what the model reads, not a second measurement: **system + tools + messages** equal `contextBreakdown`, and the deferred rows stay outside because they are what the request does not send. Inside the tool tree, `defs` splits the measured definition bucket across the tools of the request, and `total` adds the arguments and results the log attributes to each tool; a server row and a group row are the sum of the rows under them.

Every part of the plugin, in one place:

| Part | What it is |
| --- | --- |
| **strip** (above the composer) | Segmented bar with one segment per breakdown row, percentage, `~used / window`, and the three labelled family chips (`Sistema`, `Herramientas`, `Mensajes`) whose tooltip names the rows of each family; as the composer narrows the chips drop their totals first, then the cache session rate, then themselves. |
| **cache chip** (left of the strip) | Prompt-cache hit of the last turn (from the log's newest usage sample) with the session rate beside it (`tokenUsage`). |
| **Context window** headline | Projected size of the next request, the control that switches the segmented bar for the box grid, the three-category bar beside it and the legend of both drawings. |
| **Breakdown** | Twelve attributed rows in three collapsible category groups, plus since-cache, free space and the deferred figures. |
| **Tools** | The two tool rows and the two halves of the calls row, then the catalog tree: group → server → tool, with `defs` and `total` on every row, and the skills catalog closing the section. |
| **Messages** | The six rows of the messages family, same names and numbers as the breakdown, with the two rows whose detail is in Tools marked. |
| **System prompt** | The prompt sections as a category tree (`tool`, `mcp`, `harness`, `deployment`, `context`, `ui`, `app`, `team`, other), the text and where it came from. |
| **Added notices** | The `Mensajes del sistema` row, then the system messages appended during the session grouped by origin, with their blocks. |
| **Compactions** | The `Checkpoints` row, then date and time, replaced size, net saving, removed items and summary size per compaction, including the ones outside the loaded window. |
| **Session token usage** | Input, uncached input, cache read, cache write and output, with the last-turn and session cache hit. |
| **Context growth** | Prompt size of every request in the session as a sparkline, plus the newest requests as rows. |

## Limits

- **Harness notices** can dwarf **Your messages**, and that is the honest split: DSH sends its runtime context, time context, skill catalog and job notices as user-role messages of their own on every turn, so the panel attributes them to the harness. Only a user message carrying the `user` source counts as yours; a harness message without a `<system-reminder>` block is still a notice, never a prompt you wrote.
- The headline is a **projection, not a measurement**: it starts from the newest provider-reported prompt size — which already counts the system prompt, the tool definitions and the skills catalog — and adds the estimated movement of the conversation since that sample. That estimate prices conversation text at four characters per token, so it stays close while little changes and drifts when a lot does. A compaction replaces the conversation without a provider sample, so right after one the figure is stale: it can collapse to `0` (a negative delta is clamped) or keep a residual share that no longer matches the context. A prune, or any other replacement of conversation content, behaves the same way. The figure realigns at the next response that reports usage, so a session compacted and then closed keeps showing the stale value across re-opens. For the current composition use the breakdown rows (system + tools + messages), which are measured from the loaded window.
- Attribution covers what the loaded window still holds, but the **system prompt text** no longer depends on it: the scan keeps the newest `system/message` the session recorded and the panel saves that text per session, so a long Session whose history was compacted — or whose log cannot be read — still shows the last version DSH sent, and says where it came from. DSH records a new system message when the prompt changes, so the text is the last emitted version, not a live render.
- The per-source split needs the section metadata DSH writes next to the system message. A log without it falls back to one **system prompt** row carrying the whole bucket, and the MCP instructions and agent rows stay empty instead of guessing.
- **Custom agents** are only counted when they own a prompt section (an agent, team or subagent composition). The `subagent/catalog` entries are log-only facts used to reconstruct a session, so they add no prompt tokens and are not shown as a cost.
- The **deferred** figure is what the deferred schemas would add: the request declares them, the provider does not receive them, so it never enters the total.
- The calls/results split is proportional to the text the session log holds — arguments, result content, prompts, assistant text and reasoning — not an exact per-item allocation. Content a compaction or a prune replaced is dropped before it is measured. If the log cannot be read, the panel keeps the measured buckets and says so.
- The scan reads up to 60 pages of 500 messages per session and caches the result. In an extremely long Session older text outside those pages is not measured, and the proportions still apply to the measured total.
- Every non-MCP tool is listed as a **DSH tool**. DSH registers tools itself and from plugin packages, so that grouping is accurate, but it does not separate built-in tools from optional bundles.
- A tool the catalog no longer carries but the session did call is still listed, under **Herramientas DSH**, with `—` in `defs`: its arguments and results are real, its definition share is unknown.
- The two columns of the tree are shares of two measured buckets, never a second measurement: `defs` splits the measured definition total, `total` adds the arguments and results proportionally attributed from the log. A server or group row is the sum of its rows, so tiny rounding differences can show up against the row above.
- Compactions and added notices start collapsed and expand in place; the compaction list shows every entry, and the counts on their rows are the real ones. When the log cannot be read, the compaction row falls back to the summarization request's own usage.
- The box grid is a quantised drawing, not a second measurement: a window at 42,37 % fills 169 boxes and the remaining 0,12 % waits for the next box, so the grid and the bar can differ by one box. A row too small for even one box still gets one, borrowed from the biggest row, so every colour the bar paints stays visible on the grid; the bar keeps the exact proportion.
- The two drawings are two ways to see the same composition: the bar keeps the exact proportions and the grid counts boxes of a fixed number of tokens. The view button stores its choice in `localStorage` (`dsh-context-detail:view`); if storage is blocked the panel still switches for the session.
- The panel needs a session; the hero screen has no right sidebar.

## Install

```sh
git clone https://github.com/japr26/dsh-context-detail.git
```

The bundle is a local package: install the cloned directory from **Plugins** → **Add plugin**, or point `plugin_manager` `install_bundle` at the directory. It has a Client half, so the strip and the tab appear in open pages without a restart once the profile recomposes.

Built for DSH Desktop 0.2.x, verified against the 0.2.3-alpha.4 Client APIs and tested on 0.2.3-alpha.4. It reads only the Client slot and projection APIs, so it adds nothing to the prompt and cannot change Host session state.

## Checking the layout without the app

`dev/mock-tree.cjs` reads the CSS straight out of `client.js` and writes `dev/mock-tree.html`, a page that rebuilds the tools tree with the panel's own markup — group rows, server row, tool rows and the expanded skills list:

```sh
node dev/mock-tree.cjs
```

Open it in any browser and run `[300, 335, 380, 460].map(w => mockTree.measure(w))`: it returns the right edge of every column at each sidebar width and `aligned: true` when the numbers of a row share the edge of their header.

`dev/render-panel.cjs` goes further: it loads `client.js` with a fake React and a synthetic session log, renders the **real** strip and **both** drawings of the real panel, copies the real stylesheet and writes `dev/panel.html`:

```sh
node dev/render-panel.cjs
node dev/serve.cjs            # http://127.0.0.1:8899/
```

`mockPanel.measure(335)` sets both panes to that sidebar width and returns, per pane, `aligned` plus the right edge of every grid column — the check that the twelve rows, the grouped headers, the tool tree and the section lists share their edges at 300, 335, 420 and 520 px — and, for the box pane, the box count, the side of one box and the number of colours it uses (400 boxes, one colour per row, the same colours the bar prints). It also reports the three category groups and whether they are open. `mockPanel.palette()` compares every filled box with the bar segment of its row and returns the pairs that do not match (none, when the colours are congruent). `mockPanel.strip(width)` resizes the strip and returns whether the cache chip and the chips still fit at that composer width, how many family names are on screen and whether the `~used / window` figure is showing, which is how the container-query breakpoints are checked. Serving it matters because a browser refuses `file://` pages with measured layout.

## License

MIT — see [LICENSE](LICENSE). Use it, modify it, ship it.
