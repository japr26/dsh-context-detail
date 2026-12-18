window.__ModuleLoader__.load({
  id: '@local/dsh-context-detail',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const NS = 'contextDetail'
    const TAB_ID = '@local/dsh-context-detail/context'
    const TAB_KIND = 'context-detail'

    // The box view cuts the window into 400 boxes: ten rows of forty columns
    // (the column count lives in the .cdp-grid rule). Every box is worth the
    // same number of tokens, the window over 400, and it takes the colour of the
    // breakdown row it belongs to, so the grid is the bar quantised.
    const GRID_CELLS = 400
    // The three main categories, in the order every drawing prints them.
    const FAMILIES = ['system', 'tools', 'messages']

    const DICTS = {
      en: {
        'strip.label': 'Context',
        'strip.open': 'Open the context panel',
        'strip.open.pressure': 'Context measured by the harness (pressure). Open the context panel',
        'strip.open.heuristic': 'Context estimated by the heuristic. Open the context panel',
        'mode.group': 'Measurement base',
        'mode.pressure': 'Pressure',
        'mode.pressure.title': 'Pressure — the harness measurement: the prompt size the provider reported for the latest request, adjusted by what the live surface has gained or lost since that sample. The total is measured; the rows share it in the same proportions as the heuristic breakdown.',
        'mode.pressure.caption': 'Harness measurement; the rows share its total in proportion to the breakdown.',
        'mode.heuristic': 'Heuristic',
        'mode.heuristic.title': 'Heuristic — the estimate the rows add up to: DSH’s three heuristic buckets (system, tools and messages) at about four characters per token. It counts the reasoning the history keeps, so it can run above the provider prompt.',
        'mode.heuristic.caption': 'Estimate from the rows, at about four characters per token; it counts the reasoning in the history.',
        'mode.fallback.heuristic': 'No pressure measurement is available (the harness has not reported one, or it is 0): the heuristic estimate is shown instead.',
        'mode.fallback.pressure': 'There is no heuristic breakdown to show: the pressure measurement is shown instead.',
        'strip.mode.title.pressure': 'Active base: pressure, the harness measurement. Click to switch to the heuristic estimate.',
        'strip.mode.title.heuristic': 'Active base: heuristic, the estimate the rows add up to. Click to switch to the pressure measurement.',
        'strip.cache': 'Cache',
        'strip.cache.session': 'session {value}',
        'strip.cache.title': 'Prompt-cache hit — last turn {last} · session {session}',
        'strip.cat.system': 'System',
        'strip.cat.system.title': 'System family — ~{tokens} tokens, {share} of the window: {rows}. The dot is the family colour (blue, the colour of its first row) and the same one the strip, the panel and the box grid use for it; inside, the bar splits the window into rows, each in its own shade.',
        'strip.cat.tools': 'Tools',
        'strip.cat.tools.title': 'Tools family — ~{tokens} tokens, {share} of the window: {rows}. The dot is the family colour (violet, the colour of its first row) and the same one the strip, the panel and the box grid use for it; inside, the bar splits the window into rows, each in its own shade.',
        'strip.cat.messages': 'Messages',
        'strip.cat.messages.title': 'Messages family — ~{tokens} tokens, {share} of the window: {rows}. The dot is the family colour (green, the colour of its first row) and the same one the strip, the panel and the box grid use for it; inside, the bar splits the window into rows, each in its own shade.',
        'strip.cat.sources': 'the sources the breakdown lists',
        'view.group': 'Breakdown view',
        'view.grid': 'Boxes',
        'view.grid.title': 'Boxes: the same composition quantised, each box in the colour of the row it belongs to',
        'view.bar': 'Bar',
        'view.bar.title': 'One segment per breakdown row, in list order and colour',
        'view.bar.note': '1 segment per breakdown row',
        'tab.title': 'Context',
        'panel.title': 'Context window',
        'panel.subtitle': 'What the model reads on the next request',
        'row.used': 'Used',
        'row.used.title': 'The share of the context window the active measurement base occupies. The ⓘ beside it explains what the base measures and how the rows share its total.',
        'row.system': 'System prompt',
        'notices.count': '{count} blocks',
        'row.tools': 'Tools',
        'row.messages': 'Messages',
        'row.free': 'Free space',
        'section.tools': 'Tools',
        'section.tools.none': 'No tool catalog in the loaded history',
        'section.tools.hint': 'The rows above repeat the tool rows of the breakdown, with the definition each tool takes from the catalog; the calls row is split here into the arguments each call sent and the results it brought back. Deferred tools are outside the window, so they are not part of this tree.',
        'tools.calls': 'Tool calls (arguments)',
        'tools.results': 'Tool calls (results)',
        'tools.title.definitions': 'One entry per tool: its name, description and the JSON schema of its parameters. It is re-sent with every request.',
        'tools.title.calls': 'The JSON arguments of every tool call the session recorded, read from the session log.',
        'tools.title.results': 'What each tool returned: file contents, command output, search results, in the session log.',
        'tools.column.defs': 'defs',
        'tools.column.total': 'total',
        'tools.column.pct': '%',
        'tools.column.total.hint': 'Definitions plus the arguments and results the calls of these tools added.',
        'tools.server': '{name} ({count})',
        'tools.server.title': '{name} · tools: {count}',
        'tools.mcp.hint': 'Every MCP server the request carried, with the definitions of its tools and everything their calls add.',
        'tools.skills.title': 'The skill catalog travels as a harness user message, so its size is part of the Messages bucket, not of Tools.',
        'tools.skills.scope': 'messages',
        'tools.calls.count': 'calls: {count}',
        'tools.results.count': 'results: {count}',
        'tools.scan.unavailable': 'The session log could not be read; call arguments and results cannot be attributed to the tools that made them.',
        'section.messages': 'Messages',
        'messages.hint': 'Every row of the messages family, with the same names and numbers the breakdown prints. This section keeps a single level: the kind of message is already the finest attribution the log supports, the family grouping is printed above, and a category over it would only repeat that split. Skills print where their detail lives.',
        'messages.inTools': 'in Tools',
        'messages.reasoning.note': 'Agent responses include the reasoning the model streamed (~{value}); the breakdown counts it inside that row.',
        'messages.prompt': 'Your messages',
        'messages.prompt.title': 'Only the user messages you wrote yourself.',
        'messages.notices': 'Harness notices',
        'messages.notices.title': 'The <system-reminder> blocks the harness appends to a turn: session context, skill catalog changes, reminders.',
        'messages.checkpoints': 'Checkpoints',
        'messages.checkpoints.title': 'The automatically generated summaries a compaction leaves as a user message.',
        'messages.assistant': 'Agent responses',
        'messages.reasoning': 'Reasoning',
        'section.system': 'System prompt',
        'section.system.hint': 'The standing instructions DSH sends before every conversation: identity, file and tool rules, the MCP server docs and the skill catalog. They are re-sent with every request, so this is the fixed cost paid before the conversation starts.',
        'section.system.categories': 'The prompt sections grouped by the part that wrote them: `tool` documents one tool, `mcp` the instructions of one server, `team` the agents, and each other prefix names the harness module that appended it. Tool documentation, harness, deployment, file context, interface and app make up the System prompt row of the breakdown; MCP instructions and Agents have their own row, and the system notices are detailed under Added notices.',
        'system.cat.tool': 'Tool docs',
        'system.cat.tool.hint': 'One section per tool the prompt documents: its name, rules and schema.',
        'system.cat.mcp': 'MCP instructions',
        'system.cat.mcp.hint': 'The literal instructions each MCP server publishes, appended as their own prompt sections.',
        'system.cat.harness': 'Harness',
        'system.cat.harness.hint': 'The sections the harness writes about itself: identity and source rules.',
        'system.cat.deployment': 'Deployment',
        'system.cat.deployment.hint': 'The deployment prefix the host prepends to the prompt.',
        'system.cat.context': 'Files in context',
        'system.cat.context.hint': 'The file reference block the host adds so the model knows what it is reading.',
        'system.cat.ui': 'Interface',
        'system.cat.ui.hint': 'The interface rules the host appends: deliverable files and references.',
        'system.cat.app': 'App',
        'system.cat.app.hint': 'The sections describing the surface the session runs in.',
        'system.cat.team': 'Agents',
        'system.cat.team.hint': 'The agent, team and subagent sections the session registered.',
        'system.cat.other': 'Other sections',
        'system.cat.other.hint': 'Prompt sections whose origin has no category of its own yet; they are listed here instead of being dropped.',
        'section.system.none': 'The system prompt is outside the loaded history',
        'section.notices': 'Added notices',
        'system.show': 'Show the text',
        'system.log': 'Folded from the session log: every system message still in force on the surface, in the order DSH sent them. This is the complete prompt, including updates appended in place of a rewrite.',
        'system.saved': 'Restored from the copy saved earlier in this session.',
        'section.compaction': 'Compactions',
        'section.compaction.none': 'No compaction in the loaded history',
        'section.usage': 'Session token usage',
        'section.growth': 'Context growth',
        'growth.turns': '{count} turns',
        'growth.summary': '{steps} requests · {turns} turns',
        'growth.hint': 'Prompt size of every request in the session, oldest to newest. A drop is a compaction or pruned history. The list below holds every request, newest first.',
        'growth.step': 'step {index}',
        'growth.turnStep': 'turn {turn} · step {step}',
        'growth.empty': 'No request usage in the session log.',
        'usage.input': 'Uncached input',
        'usage.read': 'Cache read',
        'usage.write': 'Cache write',
        'usage.output': 'Output',
        'usage.total': 'Total input',
        'usage.hit.last': 'Cache hit · last turn',
        'usage.hit.lastTurn': 'Cache hit · turn {turn}',
        'usage.hit.session': 'Cache hit · session',
        'compaction.turn': 'Turn {turn}',
        'compaction.between': 'Between turns',
        'compaction.summary': 'Summary',
        'compaction.input': 'Input',
        'compaction.compacted': 'compacted {value}',
        'compaction.items': '{count} items',
        'compaction.count': '{count} compactions',
        'compaction.log': '{count} read from the session log, outside the loaded window.',
        'compaction.log.one': 'Read from the session log, outside the loaded window.',
        'compaction.log.all': 'All {count} read from the session log, outside the loaded window.',
        'compaction.reading': 'Reading the session log…',
        'compaction.unavailable': 'The session log could not be read; only the loaded window is listed.',
        'tools.mcp': 'MCP tools',
        'tools.plugins': 'DSH tools',
        'tools.plugins.hint': 'Tools registered by DSH itself and by plugin packages, outside the MCP servers.',
        'tools.skills': 'Skills',
        'tools.skills.none': 'The skill catalog is outside the loaded history',
        'tools.skills.catalog': 'Estimated from the installed skill catalog: the prompt text is not in the loaded history.',
        'tools.more': '{count} more',
        'break.prompt': 'Your messages',
        'break.prompt.title': 'The user messages you wrote yourself, read from the session log.',
        'break.assistant': 'Agent responses',
        'break.assistant.title': 'Every assistant message: the text it answered with and the reasoning it streamed, from the session log.',
        'break.toolcalls': 'Tool calls',
        'break.toolcalls.title': 'The JSON arguments of every tool call plus what each tool returned. Both travel as messages, so they are cut out of the message bucket and attributed to Tools.',
        'break.mcptools': 'MCP tools',
        'break.mcptools.title': 'The definitions of the tools the MCP servers contributed to the request catalog.',
        'break.systemtools': 'System tools',
        'break.systemtools.title': 'The definitions of the tools registered by DSH itself and by plugins, outside the MCP servers.',
        'break.system': 'System prompt',
        'break.system.title': 'The standing instructions DSH sends before the conversation, minus the MCP sections, which have their own row.',
        'break.skills': 'Skills',
        'break.skills.title': 'The skill catalog the harness appends to the session: the names and descriptions the model uses to choose a skill.',
        'break.mcpinstructions': 'MCP instructions',
        'break.mcpinstructions.title': 'The literal instructions each MCP server publishes, appended to the system prompt as their own sections.',
        'break.agents': 'Agents',
        'break.agents.title': 'The agent, team and subagent sections the session registered, plus the catalog of children it launched.',
        'break.sysmessages': 'System messages',
        'break.sysmessages.title': 'The replacement notices a changed system prompt appends, plus the developer messages a tool registry adds.',
        'break.notices': 'Harness notices',
        'break.notices.title': 'The <system-reminder> blocks the harness appends to a turn, without the skill catalog, which has its own row.',
        'break.checkpoints': 'Checkpoints',
        'break.checkpoints.title': 'The compaction summaries that stay in context as user messages, read from the session log.',
        'break.sinceCache': 'Since cache',
        'break.sinceCache.title': 'The uncached input the provider billed across the last turn: the tokens it read as fresh input instead of from the prompt cache.',
        'break.free': 'Free space',
        'break.free.title': 'What is left of the context window: the capacity minus the context in use.',
        'break.deferredTools': 'MCP (deferred)',
        'break.deferredTools.title': 'Tools the request declares but does not send in full. Their schemas would join the prompt only when loaded.',
        'break.deferredSkills': 'Skills (deferred)',
        'break.deferredSkills.title': 'Skill bodies that are not in the prompt: only their catalog entry travels until one is invoked.',
        'break.deferred.title': 'Outside the window',
        'break.used': 'Used',
        'compaction.net': 'net saved {value}',
        'panel.subtitle.pressure': 'The harness measurement: the last reported prompt, adjusted for what changed since that sample',
        'panel.subtitle.heuristic': 'What the history keeps, estimated at about four characters per token',
        'panel.note.pressure': 'Pressure mode is active: the total is the harness measurement — the prompt size the provider reported for the latest request, adjusted by what the live surface has gained or lost since that sample. When the heuristic breakdown is available, its three buckets — system prompt, tool catalog and messages, at about four characters per token — set the proportions, and the rows share the measured total out in those proportions. The used figure is the sum of the rows, so the percentage, the families, the bar, the legend, the box grid and the detail sections that repeat the breakdown (tools, messages, system prompt, added notices and checkpoints) all add up to that same total; the figure of each individual row is an estimated share, not a measurement of its own. Since cache stays the same in both modes because it accounts for cost, not occupancy; session token usage and context growth are the provider usage read from the log. Reads only the session; no model request is made.',
        'panel.note': 'The rows add up to the context in use: the three buckets the projection reports — system prompt, tool catalog and messages — are distributed over the sources the session log can attribute. The prompt sections that survive keep their own share, the tool schemas are split by server, and the message bucket is cut into prompts, responses, notices, skills and checkpoints; tool calls and their results travel as messages, so they are cut out of that bucket and attributed to Tools instead of billed twice. The rows are grouped in the three categories the bar draws, and the box grid is the same composition quantised: every box is worth the same number of tokens and takes the colour of its row. The used figure is the sum of the rows, so the percentage, the families and the details add up to it; the split is approximate, about four characters per token. Reads only the session; no model request is made.',
      },
      es: {
        'strip.label': 'Contexto',
        'strip.open': 'Abrir el panel de contexto',
        'strip.open.pressure': 'Contexto · medición del harness (presión). Abrir el panel de contexto',
        'strip.open.heuristic': 'Contexto · estimación heurística. Abrir el panel de contexto',
        'mode.group': 'Base de medición',
        'mode.pressure': 'Presión',
        'mode.pressure.title': 'Presión — la medición del harness: el tamaño de prompt que el proveedor informó para la última petición, ajustado por lo que la superficie viva ganó o perdió desde esa muestra. El total es medido; las filas lo reparten en las mismas proporciones del desglose heurístico.',
        'mode.pressure.caption': 'Medición del harness; las filas reparten su total en proporción al desglose.',
        'mode.heuristic': 'Heurístico',
        'mode.heuristic.title': 'Heurístico — la estimación a la que suman las filas: los tres bloques heurísticos de DSH (sistema, herramientas y mensajes) a unos cuatro caracteres por token. Cuenta el razonamiento que conserva el historial, así que puede superar al prompt del proveedor.',
        'mode.heuristic.caption': 'Estimación de las filas, a unos cuatro caracteres por token; cuenta el razonamiento del historial.',
        'mode.fallback.heuristic': 'No hay medición de presión disponible (el harness aún no informa una, o da 0): se muestra la estimación heurística.',
        'mode.fallback.pressure': 'No hay desglose heurístico disponible: se muestra la medición de presión.',
        'strip.mode.title.pressure': 'Base activa: presión, la medición del harness. Pulsa para cambiar al estimado heurístico.',
        'strip.mode.title.heuristic': 'Base activa: heurístico, la estimación a la que suman las filas. Pulsa para cambiar a la medición de presión.',
        'strip.cache': 'Caché',
        'strip.cache.session': 'sesión {value}',
        'strip.cache.title': 'Acierto de caché — último turno {last} · sesión {session}',
        'strip.cat.system': 'Sistema',
        'strip.cat.system.title': 'Familia sistema — ~{tokens} tokens, {share} de la ventana: {rows}. El punto es el color de la familia (azul, el de su primera fila) y el mismo que la franja, el panel y la rejilla de cuadros usan para ella; dentro, la barra reparte la ventana por filas, y cada fila lleva su propio tono.',
        'strip.cat.tools': 'Herramientas',
        'strip.cat.tools.title': 'Familia herramientas — ~{tokens} tokens, {share} de la ventana: {rows}. El punto es el color de la familia (violeta, el de su primera fila) y el mismo que la franja, el panel y la rejilla de cuadros usan para ella; dentro, la barra reparte la ventana por filas, y cada fila lleva su propio tono.',
        'strip.cat.messages': 'Mensajes',
        'strip.cat.messages.title': 'Familia mensajes — ~{tokens} tokens, {share} de la ventana: {rows}. El punto es el color de la familia (verde, el de su primera fila) y el mismo que la franja, el panel y la rejilla de cuadros usan para ella; dentro, la barra reparte la ventana por filas, y cada fila lleva su propio tono.',
        'strip.cat.sources': 'las fuentes que lista el desglose',
        'view.group': 'Vista del desglose',
        'view.grid': 'Cuadros',
        'view.grid.title': 'Cuadros: la misma composición cuantizada, cada cuadro en el color de la fila a la que pertenece',
        'view.bar': 'Barra',
        'view.bar.title': 'Un tramo por fila del desglose, en el orden y el color de la lista',
        'view.bar.note': '1 tramo por fila del desglose',
        'tab.title': 'Contexto',
        'panel.title': 'Ventana de contexto',
        'panel.subtitle': 'Lo que el modelo lee en la próxima petición',
        'row.used': 'En uso',
        'row.used.title': 'La parte de la ventana de contexto que ocupa la base de medición activa. El ⓘ de al lado explica qué mide la base y cómo las filas reparten su total.',
        'row.system': 'Prompt del sistema',
        'notices.count': '{count} bloques',
        'row.tools': 'Herramientas',
        'row.messages': 'Mensajes',
        'row.free': 'Espacio libre',
        'section.tools': 'Herramientas',
        'section.tools.none': 'Sin catálogo de herramientas en el historial cargado',
        'section.tools.hint': 'Las filas de arriba repiten las filas de herramientas del desglose, con la definición que toma del catálogo cada herramienta; la fila de llamadas se abre aquí en los argumentos que envió cada llamada y los resultados que trajo. Las herramientas diferidas están fuera de la ventana, así que no forman parte de este árbol.',
        'tools.calls': 'Llamadas (argumentos)',
        'tools.results': 'Llamadas (resultados)',
        'tools.title.definitions': 'Una entrada por herramienta: su nombre, su descripción y el esquema JSON de sus parámetros. Viaja en cada petición.',
        'tools.title.calls': 'Los argumentos JSON de cada llamada a herramienta que registró la sesión, leídos del registro de sesión.',
        'tools.title.results': 'Lo que devolvió cada herramienta: contenido de archivos, salida de comandos, resultados de búsqueda, del registro de sesión.',
        'tools.column.defs': 'defs',
        'tools.column.total': 'total',
        'tools.column.pct': '%',
        'tools.column.total.hint': 'Las definiciones más los argumentos y resultados que sumaron las llamadas de esas herramientas.',
        'tools.server': '{name} ({count})',
        'tools.server.title': '{name} · herramientas: {count}',
        'tools.mcp.hint': 'Cada servidor MCP que llevaba la petición, con las definiciones de sus herramientas y todo lo que suman sus llamadas.',
        'tools.skills.title': 'El catálogo de skills viaja como un mensaje de usuario del harness, así que su tamaño es parte del bloque de Mensajes y no de Herramientas.',
        'tools.skills.scope': 'mensajes',
        'tools.calls.count': 'llamadas: {count}',
        'tools.results.count': 'resultados: {count}',
        'tools.scan.unavailable': 'No se pudo leer el registro de la sesión; no se pueden atribuir los argumentos ni los resultados a las herramientas que los produjeron.',
        'section.messages': 'Mensajes',
        'messages.hint': 'Todas las filas de la familia de mensajes, con los mismos nombres y las mismas cifras que imprime el desglose. Esta sección conserva un solo nivel: el tipo de mensaje ya es la atribución más fina que permite el registro, la agrupación por familia está impresa arriba, y una categoría encima de ella solo repetiría ese reparto. Las skills dicen en su fila dónde está su detalle.',
        'messages.inTools': 'en Herramientas',
        'messages.reasoning.note': 'Las respuestas del agente incluyen el razonamiento que emitió (~{value}); el desglose lo cuenta dentro de esa fila.',
        'messages.prompt': 'Tus mensajes',
        'messages.prompt.title': 'Solo los mensajes de usuario que escribiste tú.',
        'messages.notices': 'Avisos del harness',
        'messages.notices.title': 'Los bloques <system-reminder> que el harness añade a cada turno: contexto de sesión, cambios del catálogo de skills, recordatorios.',
        'messages.checkpoints': 'Checkpoints',
        'messages.checkpoints.title': 'Los resúmenes que genera una compactación y que quedan como mensaje de usuario.',
        'messages.assistant': 'Respuestas del agente',
        'messages.reasoning': 'Razonamiento',
        'section.system': 'Prompt del sistema',
        'section.system.hint': 'Las instrucciones fijas que DSH envía antes de cada conversación: identidad, reglas de archivos y herramientas, documentación de los MCP y catálogo de skills. Se reenvían en cada petición, así que es el coste fijo antes de escribir nada.',
        'section.system.categories': 'Las secciones del prompt agrupadas por la parte que las escribió: `tool` documenta una herramienta, `mcp` las instrucciones de un servidor, `team` los agentes, y cada otro prefijo nombra el módulo del harness que la añadió. Documentación de herramientas, harness, despliegue, contexto de archivos, interfaz y aplicación forman la fila Prompt sistema del desglose; Instrucciones MCP y Agentes tienen fila propia, y los avisos del sistema se detallan en Avisos añadidos.',
        'system.cat.tool': 'Docs de herramientas',
        'system.cat.tool.hint': 'Una sección por herramienta documentada en el prompt: su nombre, sus reglas y su esquema.',
        'system.cat.mcp': 'Instrucciones MCP',
        'system.cat.mcp.hint': 'Las instrucciones literales que publica cada servidor MCP, añadidas como secciones propias del prompt.',
        'system.cat.harness': 'Harness',
        'system.cat.harness.hint': 'Las secciones que el harness escribe sobre sí mismo: identidad y reglas de origen.',
        'system.cat.deployment': 'Despliegue',
        'system.cat.deployment.hint': 'El prefijo de despliegue que el host antepone al prompt.',
        'system.cat.context': 'Archivos en contexto',
        'system.cat.context.hint': 'El bloque de referencias de archivos que añade el host para que el modelo sepa qué está leyendo.',
        'system.cat.ui': 'Interfaz',
        'system.cat.ui.hint': 'Las reglas de interfaz que añade el host: archivos entregables y sus referencias.',
        'system.cat.app': 'Aplicación',
        'system.cat.app.hint': 'Las secciones que describen la superficie en la que corre la sesión.',
        'system.cat.team': 'Agentes',
        'system.cat.team.hint': 'Las secciones de agentes, equipos y subagentes que registró la sesión.',
        'system.cat.other': 'Otras secciones',
        'system.cat.other.hint': 'Secciones del prompt cuyo origen aún no tiene categoría propia; se listan aquí en vez de descartarse.',
        'section.system.none': 'El prompt del sistema está fuera del historial cargado',
        'section.notices': 'Avisos añadidos',
        'system.show': 'Ver el texto',
        'system.log': 'Recompuesto desde el registro de la sesión: cada mensaje de sistema que sigue vigente en la superficie, en el orden en que DSH lo envió. Este es el prompt completo, incluidas las actualizaciones añadidas en vez de reescribirlo.',
        'system.saved': 'Recuperado de la copia guardada antes en esta sesión.',
        'section.compaction': 'Compactaciones',
        'section.compaction.none': 'Sin compactaciones en el historial cargado',
        'section.usage': 'Consumo de la sesión',
        'section.growth': 'Crecimiento del contexto',
        'growth.turns': '{count} turnos',
        'growth.summary': '{steps} peticiones · {turns} turnos',
        'growth.hint': 'Tamaño del prompt de cada petición de la sesión, de la más antigua a la más reciente. Una caída es una compactación o historial podado. Abajo está la lista completa, la petición más reciente primero.',
        'growth.step': 'paso {index}',
        'growth.turnStep': 'turno {turn} · paso {step}',
        'growth.empty': 'Sin uso de peticiones en el registro de la sesión.',
        'usage.input': 'Entrada sin caché',
        'usage.read': 'Caché leída',
        'usage.write': 'Caché escrita',
        'usage.output': 'Salida',
        'usage.total': 'Entrada total',
        'usage.hit.last': 'Acierto de caché · último turno',
        'usage.hit.lastTurn': 'Acierto de caché · turno {turn}',
        'usage.hit.session': 'Acierto de caché · sesión',
        'compaction.turn': 'Turno {turn}',
        'compaction.between': 'Entre turnos',
        'compaction.summary': 'Resumen',
        'compaction.input': 'Entrada',
        'compaction.compacted': 'compactado {value}',
        'compaction.items': '{count} elementos',
        'compaction.count': '{count} compactaciones',
        'compaction.log': '{count} leídas del registro de la sesión, fuera del historial cargado.',
        'compaction.log.one': 'Leída del registro de la sesión, fuera del historial cargado.',
        'compaction.log.all': 'Las {count} se leyeron del registro de la sesión, fuera del historial cargado.',
        'compaction.reading': 'Leyendo el registro de la sesión…',
        'compaction.unavailable': 'No se pudo leer el registro de la sesión; solo se lista el historial cargado.',
        'tools.mcp': 'Herramientas MCP',
        'tools.plugins': 'Herramientas DSH',
        'tools.plugins.hint': 'Herramientas que registran DSH y los plugins, fuera de los servidores MCP.',
        'tools.skills': 'Skills',
        'tools.skills.none': 'El catálogo de skills está fuera del historial cargado',
        'tools.skills.catalog': 'Estimado desde el catálogo instalado: el texto del prompt no está en el historial cargado.',
        'tools.more': '{count} más',
        'break.prompt': 'Tus mensajes',
        'break.prompt.title': 'Los mensajes de usuario que escribiste tú, leídos del registro de la sesión.',
        'break.assistant': 'Respuestas del agente',
        'break.assistant.title': 'Cada mensaje del asistente: el texto con el que respondió y el razonamiento que emitió, del registro de la sesión.',
        'break.toolcalls': 'Llamadas',
        'break.toolcalls.title': 'Los argumentos JSON de cada llamada más lo que devolvió cada herramienta. Ambos viajan como mensajes, así que se descuentan del bloque de mensajes y se atribuyen a Herramientas.',
        'break.mcptools': 'Herramientas MCP',
        'break.mcptools.title': 'Las definiciones de las herramientas que los servidores MCP aportaron al catálogo de la petición.',
        'break.systemtools': 'Herramientas DSH',
        'break.systemtools.title': 'Las definiciones de las herramientas que registran DSH y los plugins, fuera de los servidores MCP.',
        'break.system': 'Prompt sistema',
        'break.system.title': 'Las instrucciones fijas que DSH envía antes de la conversación, sin las secciones de MCP, que tienen su propia fila.',
        'break.skills': 'Skills',
        'break.skills.title': 'El catálogo de skills que el harness añade a la sesión: los nombres y descripciones con los que el modelo elige una skill.',
        'break.mcpinstructions': 'Instrucciones MCP',
        'break.mcpinstructions.title': 'Las instrucciones literales que publica cada servidor MCP, añadidas al prompt del sistema como secciones propias.',
        'break.agents': 'Agentes',
        'break.agents.title': 'Las secciones de agentes, equipos y subagentes que registró la sesión, más el catálogo de hijos que lanzó.',
        'break.sysmessages': 'Mensajes del sistema',
        'break.sysmessages.title': 'Los avisos de reemplazo que añade un prompt del sistema cambiado, más los mensajes de desarrollador que inyecta un registro de herramientas.',
        'break.notices': 'Avisos del harness',
        'break.notices.title': 'Los bloques <system-reminder> que el harness añade a cada turno, sin el catálogo de skills, que tiene su propia fila.',
        'break.checkpoints': 'Checkpoints',
        'break.checkpoints.title': 'Los resúmenes de compactación que quedan en contexto como mensajes de usuario, leídos del registro de la sesión.',
        'break.sinceCache': 'Desde caché',
        'break.sinceCache.title': 'La entrada sin caché que el proveedor cobró en el último turno: los tokens que leyó como entrada nueva en vez de desde la caché del prompt.',
        'break.free': 'Espacio libre',
        'break.free.title': 'Lo que queda de la ventana de contexto: la capacidad menos el contexto en uso.',
        'break.deferredTools': 'MCP diferidas',
        'break.deferredTools.title': 'Herramientas que la petición declara pero no envía completas. Sus esquemas entrarían en el prompt solo al cargarse.',
        'break.deferredSkills': 'Skills diferidas',
        'break.deferredSkills.title': 'Cuerpos de skills que no están en el prompt: solo viaja su entrada de catálogo hasta que se invoca una.',
        'break.deferred.title': 'Fuera de la ventana',
        'break.used': 'En uso',
        'compaction.net': 'ahorro neto {value}',
        'panel.subtitle.pressure': 'La medición del harness: el último prompt informado, ajustada por lo que cambió desde esa muestra',
        'panel.subtitle.heuristic': 'Lo que conserva el historial, estimado a unos cuatro caracteres por token',
        'panel.note': 'Las filas suman el contexto en uso: los tres bloques que publica la proyección — prompt del sistema, catálogo de herramientas y mensajes — se reparten entre las fuentes que el registro de la sesión puede atribuir. Las secciones del prompt que sobreviven conservan su parte, los esquemas se dividen por servidor y el bloque de mensajes se corta en prompts, respuestas, avisos, skills y checkpoints; las llamadas y sus resultados viajan como mensajes, así que se descuentan de ese bloque y se atribuyen a Herramientas en vez de facturarse dos veces. Las filas se agrupan en las tres categorías que dibuja la barra, y la rejilla de cuadros es la misma composición cuantizada: cada cuadro vale la misma cantidad de tokens y lleva el color de su fila. La cifra en uso es la suma de las filas, así que el porcentaje, las familias y los detalles suman hasta ella; el reparto es aproximado, unos cuatro caracteres por token. Solo lee la sesión; no hace ninguna petición al modelo.',
        'panel.note.pressure': 'Modo presión activo: el total es la medición del harness — el tamaño de prompt que el proveedor informó para la última petición, ajustado por lo que la superficie viva ganó o perdió desde esa muestra. Cuando hay desglose heurístico disponible, sus tres bloques — prompt del sistema, catálogo de herramientas y mensajes, a unos cuatro caracteres por token — fijan las proporciones, y las filas reparten entre ellas el total medido. La cifra en uso es la suma de las filas, así que el porcentaje, las familias, la barra, la leyenda, la rejilla de cuadros y las secciones de detalle que repiten el desglose (herramientas, mensajes, prompt del sistema, avisos añadidos y checkpoints) suman ese mismo total; la cifra de cada fila individual es una porción estimada, no una medición propia. «Desde caché» queda igual en ambos modos porque contabiliza coste, no ocupación; el consumo de la sesión y el crecimiento del contexto son el uso facturado por el proveedor leído del registro. Solo lee la sesión; no hace ninguna petición al modelo.',
      },
    }

    const CSS = [
      '.cdp-root{display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0;box-sizing:border-box;width:calc(100% - 2 * var(--dsh-composer-side-clearance, 16px));max-width:var(--dsh-composer-card-max-width, 952px);margin:0 auto;font-size:11px;line-height:1.4;color:var(--dsw-alias-label-secondary)}',
      '.cdp-side{display:flex;align-items:center;min-width:0}',
      '.cdp-side-left{flex:1 1 auto;justify-content:flex-start;overflow:hidden}',
      '.cdp-side-right{flex:0 0 auto;justify-content:flex-end}',
      '.cdp-strip{display:inline-flex;align-items:center;gap:7px;min-width:0;max-width:100%;padding:3px 8px;border:1px solid transparent;border-radius:8px;background:transparent;color:inherit;font:inherit;cursor:pointer}',
      '.cdp-strip:hover{background:var(--dsw-alias-bg-layer-2);border-color:var(--dsw-alias-border-l1)}',
      '.cdp-strip:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:1px}',
      '.cdp-title{white-space:nowrap}',
      '.cdp-bar{display:inline-flex;flex:0 0 auto;width:104px;height:6px;border-radius:3px;overflow:hidden;background:var(--dsw-alias-bg-layer-2);box-shadow:inset 0 0 0 1px var(--dsw-alias-border-l1)}',
      '.cdp-seg{height:100%;min-width:1px}',
      // One hue per row, and the very same hue on every drawing of it: the bar
      // segment, the row swatch, the category tree of the system prompt and the
      // box of the grid. `cdp-dot-<row>` paints any element; `cdp-cell.cdp-cell-<row>`
      // paints a box (the compound selector wins over the empty-box rule below).
      // The twelve hues are spread around the wheel and checked pairwise: ΔE >= 27
      // on the dark palette and >= 23 on the light one, so no two rows read alike
      // at swatch size. light-dark() follows the host's own colour scheme.
      '.cdp-seg + .cdp-seg{box-shadow:inset 1px 0 0 rgba(0,0,0,.3)}',
      '.cdp-dot-system,.cdp-cell.cdp-cell-system{background:light-dark(#2563EB,#60A5FA)}',
      '.cdp-dot-mcpinstructions,.cdp-cell.cdp-cell-mcpinstructions{background:light-dark(#0F766E,#2DD4BF)}',
      '.cdp-dot-agents,.cdp-cell.cdp-cell-agents{background:light-dark(#A21CAF,#E879F9)}',
      '.cdp-dot-sysmessages,.cdp-cell.cdp-cell-sysmessages{background:light-dark(#475569,#94A3B8)}',
      '.cdp-dot-mcptools,.cdp-cell.cdp-cell-mcptools{background:light-dark(#6D28D9,#A78BFA)}',
      '.cdp-dot-systemtools,.cdp-cell.cdp-cell-systemtools{background:light-dark(#B91C1C,#F87171)}',
      '.cdp-dot-prompt,.cdp-cell.cdp-cell-prompt{background:light-dark(#15803D,#4ADE80)}',
      '.cdp-dot-assistant,.cdp-cell.cdp-cell-assistant{background:light-dark(#BE185D,#F472B6)}',
      '.cdp-dot-toolcalls,.cdp-cell.cdp-cell-toolcalls{background:light-dark(#B45309,#FBBF24)}',
      '.cdp-dot-skills,.cdp-cell.cdp-cell-skills{background:light-dark(#4D7C0F,#A3E635)}',
      '.cdp-dot-checkpoints,.cdp-cell.cdp-cell-checkpoints{background:light-dark(#8A5A2B,#C08A5A)}',
      '.cdp-dot-notices,.cdp-cell.cdp-cell-notices{background:light-dark(#5F6B2F,#9AA36B)}',
      // A category takes the colour of its first row, so its identity hue is
      // never a colour its own segments do not use: azul para sistema (la fila
      // del prompt), violeta para herramientas (herramientas MCP) y verde para
      // mensajes (tus mensajes).
      '.cdp-fam-system{background:light-dark(#2563EB,#60A5FA)}',
      '.cdp-fam-tools{background:light-dark(#6D28D9,#A78BFA)}',
      '.cdp-fam-messages{background:light-dark(#15803D,#4ADE80)}',
      '.cdp-dot-used{background:var(--dsw-alias-brand-primary)}',
      '.cdp-swatch-neutral{background:var(--dsw-alias-label-secondary);opacity:.7}',
      '.cdp-pct{color:var(--dsw-alias-label-primary);font-variant-numeric:tabular-nums;white-space:nowrap}',
      '.cdp-fig{font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.cdp-cat{display:inline-flex;align-items:center;gap:3px;font-variant-numeric:tabular-nums;white-space:nowrap}',
      '.cdp-cat i{width:6px;height:6px;border-radius:2px;display:inline-block;flex:0 0 auto}',
      '.cdp-cat-label{color:var(--dsw-alias-label-secondary)}',
      '.cdp-cat-val{color:var(--dsw-alias-label-primary)}',
      '.cdp-chev{flex:0 0 auto;opacity:.7}',
      '.cdp-cache-label{white-space:nowrap}',
      '.cdp-cache-session{white-space:nowrap;color:var(--dsw-alias-label-secondary)}',
      '.cdp-cache-bar{display:inline-flex;flex:0 0 auto;width:34px;height:5px;border-radius:3px;overflow:hidden;background:var(--dsw-alias-bg-layer-2);box-shadow:inset 0 0 0 1px var(--dsw-alias-border-l1)}',
      '.cdp-cache-fill{display:block;height:100%;background:var(--dsw-alias-state-success-primary)}',
      // The row gives up its parts as its own width runs out, keeping the family
      // names longest: the `~used / window` figures go first, then the session
      // cache rate, then the family totals, then the chips themselves. The query
      // reads the composer card width, not the viewport, so a wide composer keeps
      // the names on a narrow window. Containers need Chromium 105 and the palette
      // already needs light-dark() (123), so no viewport fallback is needed.
      '.cdp-root{container-type:inline-size}',
      '@container (max-width:800px){.cdp-fig{display:none}}',
      '@container (max-width:700px){.cdp-cache-session{display:none}}',
      '@container (max-width:640px){.cdp-cat-val{display:none}}',
      '@container (max-width:560px){.cdp-cat{display:none}}',

      '.cdp-tab{height:100%;overflow:auto;box-sizing:border-box;padding:14px 16px 24px;font-size:12px;line-height:1.5;color:var(--dsw-alias-label-primary)}',
      '.cdp-tab-head{display:flex;align-items:baseline;justify-content:space-between;gap:10px}',
      '.cdp-tab-title{margin:0;font-size:13px;font-weight:600}',
      '.cdp-tab-fig{font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-secondary);white-space:nowrap}',
      '.cdp-tab-pct{font-size:26px;font-weight:600;line-height:1.2;margin:8px 0 10px;font-variant-numeric:tabular-nums}',
      '.cdp-tab-pct small{font-size:11px;font-weight:400;color:var(--dsw-alias-label-secondary);margin-left:8px}',
      '.cdp-tab-bar{display:flex;height:8px;border-radius:4px;overflow:hidden;background:var(--dsw-alias-bg-layer-2);box-shadow:inset 0 0 0 1px var(--dsw-alias-border-l1)}',
      // The control and the three-category bar share one row: the bar is the
      // window cut in three, the same split the chips and the groups print.
      '.cdp-viewhead{display:flex;align-items:center;gap:10px;margin:0 0 8px}',
      '.cdp-switch{display:inline-flex;gap:2px;padding:2px;border-radius:8px;background:var(--dsw-alias-bg-layer-2);box-shadow:inset 0 0 0 1px var(--dsw-alias-border-l1)}',
      '.cdp-switch-btn{appearance:none;border:0;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;line-height:1.4;padding:3px 9px;border-radius:6px;cursor:pointer}',
      '.cdp-switch-btn:hover{color:var(--dsw-alias-label-primary)}',
      '.cdp-switch-btn:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:1px}',
      // The active view is a solid pill with the label colour as its fill, so it
      // stays unmistakable in either colour scheme: a brand fill would leave
      // white text at about 3:1 in the dark palette.
      '.cdp-switch-btn[aria-pressed="true"]{background:var(--dsw-alias-label-primary);color:var(--dsw-alias-bg-layer-2);font-weight:600}',
      // The measurement base (pressure or heuristic) is chosen once for the whole
      // plugin. It looks like the view switch but sits on its own row above the
      // headline in the panel, with the explanation of the active base in the ⓘ
      // beside Used, and as a single pill on the strip so both consumers never
      // disagree.
      '.cdp-modes{display:flex;align-items:center;margin:0 0 6px}',
      '.cdp-mode-switch{display:inline-flex;gap:2px;padding:2px;border-radius:8px;background:var(--dsw-alias-bg-layer-2);box-shadow:inset 0 0 0 1px var(--dsw-alias-border-l1)}',
      '.cdp-mode-btn{appearance:none;border:0;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;line-height:1.4;padding:3px 9px;border-radius:6px;cursor:pointer}',
      '.cdp-mode-btn:hover{color:var(--dsw-alias-label-primary)}',
      '.cdp-mode-btn:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:1px}',
      '.cdp-mode-btn[aria-pressed="true"]{background:var(--dsw-alias-label-primary);color:var(--dsw-alias-bg-layer-2);font-weight:600}',
      // Informational prose is folded into a small ⓘ icon sitting to the right
      // of the heading, the figure or the row it explains. The icon is a focusable
      // note: its title and aria-label carry the full explanation, so the panel
      // stays a short list of names and numbers until the text is asked for.
      // The ⓘ is two thirds of its first size: 9.33px circle, 6px glyph.
      '.cdp-info{display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;width:9.33px;height:9.33px;padding:0;margin:0 0 0 3.5px;border:0.67px solid currentColor;border-radius:50%;background:transparent;color:var(--dsw-alias-label-secondary);font:700 6px/1 ui-sans-serif,system-ui,sans-serif;font-style:normal;letter-spacing:0;text-transform:none;vertical-align:middle;cursor:help;box-sizing:border-box;user-select:none}',
      '.cdp-info:hover,.cdp-info:focus-visible{color:var(--dsw-alias-label-primary);outline:2px solid var(--dsw-alias-brand-primary);outline-offset:1px}',
      '.cdp-info-warn{color:var(--dsw-alias-state-warn-primary,var(--dsw-alias-label-primary))}',
      '.cdp-section-title .cdp-info{display:inline-flex;margin-left:4px;position:relative;top:-1px}',
      '.cdp-tab-pct .cdp-info{width:10.67px;height:10.67px;font-size:6.67px;margin-left:4.5px;position:relative;top:-2px}',
      '.cdp-modebtn{appearance:none;font:inherit;font-size:10.5px;line-height:1.4;padding:2px 7px;border-radius:6px;border:1px solid var(--dsw-alias-border-l1);background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;white-space:nowrap}',
      '.cdp-modebtn:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-2)}',
      '.cdp-modebtn:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:1px}',
      '.cdp-side-left{gap:6px}',
      '@container (max-width:620px){.cdp-modebtn{display:none}}',
      '.cdp-fambar{display:flex;flex:1 1 auto;min-width:60px;height:8px;border-radius:4px;overflow:hidden;background:var(--dsw-alias-bg-layer-2);box-shadow:inset 0 0 0 1px var(--dsw-alias-border-l1)}',
      '.cdp-band{height:100%;min-width:1px}',
      '.cdp-band + .cdp-band{box-shadow:inset 1px 0 0 rgba(0,0,0,.3)}',
      '.cdp-legend{display:flex;flex-wrap:wrap;gap:4px 12px;margin:0 0 10px;color:var(--dsw-alias-label-secondary);font-size:10.5px}',
      '.cdp-legend-item{display:inline-flex;align-items:center;gap:4px;white-space:nowrap}',
      '.cdp-legend-item i{width:7px;height:7px;border-radius:2px;flex:0 0 auto}',
      '.cdp-legend-pct{color:var(--dsw-alias-label-primary);font-variant-numeric:tabular-nums}',
      // Forty columns of ten rows: one box per fixed number of tokens, each box
      // in its row's colour, the same colour the bar prints for that row.
      '.cdp-grid{display:grid;grid-template-columns:repeat(40,minmax(0,1fr));gap:1.5px;margin:0 0 10px}',
      '.cdp-cell{aspect-ratio:1/1;border-radius:1.5px;background:color-mix(in srgb,var(--dsw-alias-state-idle-primary) 28%,transparent)}',
      // The breakdown: one collapsible group per category, open by default. Its
      // header takes the same three columns as the rows under it, and the rows
      // only indent their label so the numbers stay aligned with the header.
      '.cdp-break{margin:0 0 4px}',
      '.cdp-group{display:block}',
      '.cdp-group-summary{cursor:pointer;list-style:none;display:grid;grid-template-columns:minmax(0,1fr) 62px 50px;gap:10px;align-items:center;padding:4px 0;color:var(--dsw-alias-label-primary)}',
      '.cdp-group-summary::-webkit-details-marker{display:none}',
      '.cdp-group-title{display:flex;align-items:center;gap:7px;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-weight:600}',
      '.cdp-group-title::before{content:"";flex:0 0 auto;width:0;height:0;border-left:5px solid currentColor;border-top:4px solid transparent;border-bottom:4px solid transparent;transition:transform .15s;color:var(--dsw-alias-label-secondary)}',
      '.cdp-group[open] > .cdp-group-summary .cdp-group-title::before{transform:rotate(90deg)}',
      '.cdp-group-title i{width:8px;height:8px;border-radius:2px;flex:0 0 auto}',
      '.cdp-group-val,.cdp-group-pct{text-align:right;font-variant-numeric:tabular-nums;font-weight:400;color:var(--dsw-alias-label-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.cdp-group > .cdp-rows{margin:0 0 6px}',
      '.cdp-group .cdp-row-label{padding-left:14px}',
      '.cdp-rows-split{border-top:1px solid var(--dsw-alias-border-l1);padding-top:8px;margin-top:8px}',
      '.cdp-syscats{display:flex;flex-direction:column;gap:2px;margin:2px 0 10px}',
      '.cdp-syscat{margin:0}',
      // The category header and its elements share the breakdown's number
      // columns, so a system category lines up with the row it belongs to.
      '.cdp-syscat .cdp-summary-cols,.cdp-syscat .cdp-list{grid-template-columns:minmax(0,1fr) 62px 50px}',
      '.cdp-syscat > .cdp-list{margin:4px 0 8px}',
      '.cdp-rows{display:grid;grid-template-columns:minmax(0,1fr) 62px 50px;gap:5px 10px;margin:0}',
      '.cdp-row-label .cdp-info{width:8px;height:8px;font-size:5.33px;margin-left:1.5px;border-width:0.67px}',
      '.cdp-toolhead .cdp-th-info{display:inline-flex;align-items:center;justify-content:flex-end;gap:1px;white-space:nowrap}',
      '.cdp-toolhead .cdp-info{width:8px;height:8px;font-size:5.33px;margin-left:1.5px;border-width:0.67px}',
      '.cdp-break-group{grid-column:1 / -1;font-size:9px;letter-spacing:.04em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);opacity:.8;margin-top:1px}',
      '.cdp-rows-tight{margin-top:6px}',
      '.cdp-row-label{display:flex;align-items:center;gap:6px;color:var(--dsw-alias-label-secondary);overflow:hidden;white-space:nowrap;text-overflow:ellipsis}',
      '.cdp-swatch{width:8px;height:8px;border-radius:2px;flex:0 0 auto}',
      '.cdp-swatch-free{background:var(--dsw-alias-state-idle-primary)}',
      '.cdp-row-val{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.cdp-row-pct{text-align:right;font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.cdp-section{margin:16px 0 0;padding-top:12px;border-top:1px solid var(--dsw-alias-border-l1)}',
      '.cdp-section-summary{cursor:pointer;list-style:none;display:flex;align-items:center;gap:8px;padding:2px 0}',
      '.cdp-section-summary::-webkit-details-marker{display:none}',
      '.cdp-section-summary::before{content:"";flex:0 0 auto;width:0;height:0;border-left:5px solid currentColor;border-top:4px solid transparent;border-bottom:4px solid transparent;transition:transform .15s;color:var(--dsw-alias-label-secondary)}',
      '.cdp-section[open] > .cdp-section-summary::before{transform:rotate(90deg)}',
      '.cdp-section-title{margin:0;flex:1 1 auto;font-size:11px;font-weight:600;letter-spacing:.02em;text-transform:uppercase;color:var(--dsw-alias-label-secondary)}',
      '.cdp-section-meta{flex:0 0 auto;font-size:11px;font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-secondary);white-space:nowrap}',
      '.cdp-section-body{padding-top:8px}',
      '.cdp-details{margin:0}',
      '.cdp-summary{cursor:pointer;list-style:none;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:3px 0;color:var(--dsw-alias-label-secondary)}',
      '.cdp-summary::-webkit-details-marker{display:none}',
      '.cdp-summary-text{display:flex;align-items:center;gap:7px;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}',
      '.cdp-summary-text::before{content:"";flex:0 0 auto;width:0;height:0;border-left:5px solid currentColor;border-top:4px solid transparent;border-bottom:4px solid transparent;transition:transform .15s}',
      '.cdp-details[open] > .cdp-summary .cdp-summary-text::before{transform:rotate(90deg)}',
      '.cdp-summary-val{font-variant-numeric:tabular-nums;flex:0 0 auto}',
      '.cdp-summary.cdp-summary-cols{display:grid;grid-template-columns:minmax(0,1fr) 72px 56px;gap:10px;align-items:center;justify-content:initial}',
      // Tool hierarchy: one row that prints the definition share, then the same
      // definition plus the arguments and results its calls added, then the share
      // of the window. Group rows, server rows and tool rows share the grid.
      '.cdp-summary.cdp-summary-cols4{display:grid;grid-template-columns:minmax(0,1fr) 50px 54px 38px;gap:8px;align-items:center;justify-content:initial}',
      '.cdp-summary-cols4 .cdp-summary-val{text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.cdp-muted{color:var(--dsw-alias-label-secondary);opacity:.85}',
      '.cdp-toolhead{display:grid;grid-template-columns:minmax(0,1fr) 50px 54px 38px;gap:8px;margin:9px 0 1px;font-size:9px;letter-spacing:.04em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);opacity:.8}',
      '.cdp-toolhead span{text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.cdp-toolhead span:first-child{text-align:left}',
      '.cdp-toolrows{display:grid;grid-template-columns:minmax(0,1fr) 50px 54px 38px;gap:4px 8px;margin:4px 0 0;padding:0;list-style:none}',
      // Only the label is indented, so the three number columns stay aligned
      // with the group rows above.
      '.cdp-tool-nest{margin:6px 0 0}',
      '.cdp-tool-nest > .cdp-summary .cdp-summary-text{padding-left:12px}',
      '.cdp-toolrows-nested .cdp-toolrow{padding-left:24px}',
      '.cdp-toolrow{min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;color:var(--dsw-alias-label-secondary)}',
      '.cdp-tool-defs,.cdp-tool-total,.cdp-tool-pct{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.cdp-tool-defs,.cdp-tool-pct{color:var(--dsw-alias-label-secondary)}',
      '.cdp-skill-row{padding-left:12px}',
      '.cdp-summary-cols .cdp-summary-val{text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.cdp-summary-pct{text-align:right;font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.cdp-list{display:grid;grid-template-columns:minmax(0,1fr) 72px 56px;gap:4px 10px;margin:8px 0 0;padding:0;list-style:none}',
      '.cdp-item{min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;color:var(--dsw-alias-label-secondary)}',
      '.cdp-item-val{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.cdp-item-pct{text-align:right;font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.cdp-hit{display:flex;align-items:center;gap:8px;margin:0 0 9px;font-size:12px}',
      '.cdp-hit-label{color:var(--dsw-alias-label-secondary);white-space:nowrap}',
      '.cdp-hit-value{font-variant-numeric:tabular-nums;font-weight:600;color:var(--dsw-alias-state-success-primary);white-space:nowrap}',
      '.cdp-hit-bar{flex:1 1 auto;height:5px;border-radius:3px;background:var(--dsw-alias-bg-layer-2);overflow:hidden;box-shadow:inset 0 0 0 1px var(--dsw-alias-border-l1)}',
      '.cdp-hit-fill{display:block;height:100%;background:var(--dsw-alias-state-success-primary)}',
      '.cdp-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px;color:var(--dsw-alias-label-primary)}',
      '.cdp-pre{max-height:200px;overflow:auto;margin:8px 0 0;padding:8px 10px;border-radius:8px;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l1);font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:10.5px;line-height:1.45;white-space:pre-wrap;word-break:break-word;color:var(--dsw-alias-label-secondary)}',
      '.cdp-empty{margin:4px 0 0;color:var(--dsw-alias-label-secondary)}',
      '.cdp-compaction{display:grid;grid-template-columns:1fr auto;gap:2px 10px;margin:0 0 8px}',
      '.cdp-compaction-when{color:var(--dsw-alias-label-primary)}',
      '.cdp-compaction-meta{grid-column:1 / -1;color:var(--dsw-alias-label-secondary);font-size:11px;font-variant-numeric:tabular-nums}',
      '.cdp-hint{margin:2px 0 9px;color:var(--dsw-alias-label-secondary);font-size:11px;line-height:1.45}',
      '.cdp-compactions{padding:6px 0 0}',
      '.cdp-compactions .cdp-compaction:last-child{margin-bottom:0}',
      '.cdp-growth{display:block;width:100%;height:72px;margin:6px 0 10px;overflow:visible}',
      '.cdp-growth-area{fill:var(--dsw-alias-brand-primary);opacity:.12}',
      '.cdp-growth-line{fill:none;stroke:var(--dsw-alias-brand-primary);stroke-width:1.6;stroke-linejoin:round;stroke-linecap:round}',
      '.cdp-growth-dot{fill:var(--dsw-alias-state-success-primary)}',
      '.cdp-growth-dot-last{fill:var(--dsw-alias-brand-primary)}',
      '.cdp-growth-list{display:grid;grid-template-columns:86px minmax(0,1fr) 62px;gap:4px 10px;max-height:200px;overflow:auto;margin:0;padding:0;list-style:none}',
      '.cdp-growth-item{min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums}',
      '.cdp-growth-track{height:5px;border-radius:3px;background:var(--dsw-alias-bg-layer-2);overflow:hidden;align-self:center;box-shadow:inset 0 0 0 1px var(--dsw-alias-border-l1)}',
      '.cdp-growth-fill{display:block;height:100%;background:var(--dsw-alias-brand-primary)}',
      '.cdp-growth-val{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}',
    ].join('\n')

    /** Insert the package stylesheet with the strongest mechanism the host allows. */
    function adoptStyles() {
      try {
        if (typeof CSSStyleSheet === 'function' && 'adoptedStyleSheets' in document) {
          const sheet = new CSSStyleSheet()
          sheet.replaceSync(CSS)
          document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet]
          return () => {
            document.adoptedStyleSheets = document.adoptedStyleSheets.filter(candidate => candidate !== sheet)
          }
        }
      } catch (error) {
        console.error('[context-detail] adopted stylesheet unavailable', error)
      }
      const element = document.createElement('style')
      element.textContent = CSS
      document.head.appendChild(element)
      return () => { element.remove() }
    }

    function isNumber(value) {
      return typeof value === 'number' && Number.isFinite(value)
    }

    /** Compact token count for a strip, table cell or tab row. */
    function compact(value, locale) {
      if (!isNumber(value)) return '—'
      const format = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 })
      const magnitude = Math.abs(value)
      if (magnitude < 1000) return format.format(Math.round(value))
      if (magnitude < 1e6) return format.format(Math.round(value / 100) / 10) + 'K'
      return format.format(Math.round(value / 1e5) / 10) + 'M'
    }

    function percentOf(part, whole) {
      if (!isNumber(part) || !isNumber(whole) || whole <= 0) return 0
      return Math.round(part / whole * 1000) / 10
    }

    /** Share of the window, with a second decimal for small parts. */
    function share(part, whole) {
      if (!isNumber(part) || !isNumber(whole) || whole <= 0) return ''
      const value = part / whole * 100
      return (value >= 10 ? Math.round(value * 10) / 10 : Math.round(value * 100) / 100) + '%'
    }

    /**
     * Compact stamp for a dated row: short month and day, then the clock time,
     * with no year. The active locale decides the order and the wording, so an
     * English panel prints "Nov 24 · 21:25" and a Spanish one "24 nov. · 21:25".
     */
    function formatWhen(time, locale) {
      if (!isNumber(time)) return ''
      const date = new Date(time)
      const day = date.toLocaleDateString(locale, { month: 'short', day: 'numeric' })
      const clock = date.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' })
      return day + ' · ' + clock
    }

    /** Read the skill catalog the system prompt carries, one entry per line. */
    function parseSkills(systemText) {
      if (typeof systemText !== 'string' || systemText.length === 0) return null
      const open = systemText.indexOf('<available_skills>')
      const close = systemText.indexOf('</available_skills>')
      if (open < 0 || close <= open) return null
      const block = systemText.slice(open, close)
      const entries = []
      for (const line of block.split('\n')) {
        const match = /^\s*[-*]\s+`([^`]+)`/.exec(line)
          || /^\s*[-*]\s+([a-z0-9][a-z0-9._-]{2,})\s*[:(]/.exec(line)
        if (match) entries.push({ name: match[1], size: line.length })
      }
      if (entries.length === 0) return null
      return { entries, chars: block.length }
    }

    /**
     * Colour of a prompt-cache hit percentage, shared by the strip chip and
     * the Session token usage rows. Red below 50 %, deep orange up to 60 %,
     * orange up to 70 %, yellow up to 80 %, lime up to 90 %, and the theme's
     * success green above that. The red and green follow the host palette;
     * the two oranges are fixed, and the yellow and lime follow the host's
     * colour scheme so they stay legible in light and dark.
     */
    function hitColor(percent) {
      if (!isNumber(percent)) return undefined
      const value = Math.max(0, Math.min(100, percent))
      if (value < 50) return 'var(--dsw-alias-state-error-primary)'
      if (value <= 60) return '#E85D04'
      if (value <= 70) return '#FB8500'
      if (value <= 80) return 'light-dark(#CA8A04,#FACC15)'
      if (value <= 90) return 'light-dark(#65A30D,#A3E635)'
      return 'var(--dsw-alias-state-success-primary)'
    }

    /**
     * Session totals and the prompt-cache hit rate, when the provider reported
     * them. The hit is the cached reads over every billed input token: reads,
     * writes and uncached input. A cache write is input the provider stored
     * instead of serving from the cache, so it belongs in the denominator.
     */
    function usageDetail(usage) {
      if (!usage || typeof usage !== 'object') return null
      const read = isNumber(usage.cacheReadTokens) ? usage.cacheReadTokens : 0
      const write = isNumber(usage.cacheWriteTokens) ? usage.cacheWriteTokens : 0
      const uncached = isNumber(usage.uncachedInputTokens) ? usage.uncachedInputTokens : 0
      const output = isNumber(usage.outputTokens) ? usage.outputTokens : 0
      const total = read + write + uncached
      if (total <= 0 && output <= 0) return null
      const denominator = total
      return {
        read,
        write,
        uncached,
        output,
        total,
        hit: denominator > 0 ? read / denominator * 100 : undefined,
      }
    }

    /** Read the three composition estimates, or null when the projection is absent. */
    function readSplit(breakdown) {
      if (!breakdown || typeof breakdown !== 'object') return null
      const system = isNumber(breakdown.systemTokens) ? breakdown.systemTokens : 0
      const tools = isNumber(breakdown.toolsTokens) ? breakdown.toolsTokens : 0
      const messages = isNumber(breakdown.messageTokens) ? breakdown.messageTokens : 0
      if (system + tools + messages <= 0) return null
      return { system, tools, messages }
    }

    /**
     * Distribute the filled share of the box grid across the three families.
     * The grid holds 400 boxes of the same size, so a window at 42,37 % fills
     * 169 boxes and the remaining 0,12 % waits for the next one. Only the
     * fallback path without a log scan uses this; with a breakdown the boxes
     * come from boxRuns, row by row.
     */
    function cellCounts(percent, split) {
      const filled = Math.max(0, Math.min(GRID_CELLS, Math.round(percent / 100 * GRID_CELLS)))
      if (!split) return [filled, 0, 0]
      const total = split.system + split.tools + split.messages
      if (total <= 0) return [filled, 0, 0]
      let system = Math.round(filled * split.system / total)
      let tools = Math.round(filled * split.tools / total)
      let over = system + tools - filled
      if (over > 0) {
        const fromTools = Math.min(tools, over)
        tools -= fromTools
        over -= fromTools
        system = Math.max(0, system - over)
      }
      return [system, tools, Math.max(0, filled - system - tools)]
    }

    /**
     * The three family totals the strip chips, the panel bar and the box grid
     * draw. The breakdown rows add up to the measured buckets, so the families
     * are the same three numbers whether they come from the rows or from the
     * projection; the rows make them finer inside each family.
     */
    function familyTotals(compo, split) {
      if (!compo || !Array.isArray(compo.rows) || compo.rows.length === 0) return split
      const totals = { system: 0, tools: 0, messages: 0 }
      for (const row of compo.rows) {
        if (totals[row.family] !== undefined) totals[row.family] += row.tokens
      }
      return totals
    }

    /** The rows inside a family, in list order, for a chip tooltip. */
    function familyRows(compo, family, t) {
      if (!compo || !Array.isArray(compo.rows)) return ''
      return compo.rows
        .filter(row => row.family === family)
        .map(row => t('break.' + row.key))
        .join(', ')
    }

    /** The tooltip of a family chip: what the family is, its size and its colour. */
    function familyTitle(t, locale, compo, totals, family, capacity) {
      const tokens = totals ? totals[family] : undefined
      return t('strip.cat.' + family + '.title', {
        tokens: compact(tokens, locale),
        share: share(tokens, capacity),
        rows: familyRows(compo, family, t) || t('strip.cat.sources'),
      })
    }

    function segmentWidths(percent, split) {
      if (!split) return [{ key: 'used', className: 'cdp-seg cdp-dot-used', width: percent }]
      const total = split.system + split.tools + split.messages
      return [
        { key: 'system', className: 'cdp-seg cdp-fam-system', width: percent * split.system / total },
        { key: 'tools', className: 'cdp-seg cdp-fam-tools', width: percent * split.tools / total },
        { key: 'messages', className: 'cdp-seg cdp-fam-messages', width: percent * split.messages / total },
      ]
    }

    function safeStringify(value) {
      try {
        return JSON.stringify(value) || ''
      } catch (error) {
        return ''
      }
    }

    /**
     * Group the request's tool catalog into MCP servers and other tools, then
     * split the measured tool total across every entry at once so the two
     * groups add up to that total instead of each claiming all of it.
     */
    function groupTools(tools, toolsTokens) {
      if (!Array.isArray(tools) || tools.length === 0) return null
      const entries = []
      const servers = new Map()
      for (const tool of tools) {
        const name = tool && typeof tool.name === 'string' ? tool.name : ''
        if (!name) continue
        const size = safeStringify(tool).length
        const match = /^mcp__(.+?)__(.+)$/.exec(name)
        if (match) {
          const server = match[1]
          const entry = servers.get(server) || { server, size: 0, count: 0 }
          entry.size += size
          entry.count += 1
          servers.set(server, entry)
        } else {
          entries.push({ key: 'tool:' + name, label: name, size, group: 'other' })
        }
      }
      for (const entry of servers.values()) {
        entries.push({ key: 'mcp:' + entry.server, label: entry.server, size: entry.size, group: 'mcp', count: entry.count })
      }
      const total = entries.reduce((sum, entry) => sum + entry.size, 0)
      if (!isNumber(toolsTokens) || toolsTokens <= 0 || total <= 0) return null
      const sized = entries
        .map(entry => ({ ...entry, tokens: toolsTokens * entry.size / total }))
        .sort((left, right) => right.tokens - left.tokens)
      return {
        mcpRows: sized.filter(entry => entry.group === 'mcp'),
        otherRows: sized.filter(entry => entry.group === 'other'),
        toolCount: tools.length,
      }
    }

    /**
     * Re-cut the measured messages bucket into tool calls, tool results and the
     * conversation that remains, distributing it in proportion to the text the
     * session log carries for each part. Definitions keep their measured total,
     * so the top "Tools" row adds the real tool context to the catalog.
     */
    function toolUsageTokens(usage, split) {
      if (!usage || !split || !isNumber(split.messages) || split.messages <= 0) return null
      const userChars = isNumber(usage.userChars) ? usage.userChars : 0
      const noticeChars = isNumber(usage.noticeChars) ? usage.noticeChars : 0
      const checkpointChars = isNumber(usage.checkpointChars) ? usage.checkpointChars : 0
      const assistantChars = isNumber(usage.assistantChars) ? usage.assistantChars : 0
      const reasoningChars = isNumber(usage.reasoningChars) ? usage.reasoningChars : 0
      const developerChars = isNumber(usage.developerChars) ? usage.developerChars : 0
      const messageChars = userChars + noticeChars + checkpointChars
        + assistantChars + reasoningChars + developerChars
      const callChars = isNumber(usage.callChars) ? usage.callChars : 0
      const resultChars = isNumber(usage.resultChars) ? usage.resultChars : 0
      const toolChars = callChars + resultChars
      const totalChars = messageChars + toolChars
      if (totalChars <= 0) return null
      const ratio = split.messages / (totalChars / 4)
      let callTokens = Math.max(0, Math.round(callChars / 4 * ratio))
      let resultTokens = Math.max(0, Math.round(resultChars / 4 * ratio))
      const overflow = callTokens + resultTokens - split.messages
      if (overflow > 0) {
        const trim = Math.min(resultTokens, overflow)
        resultTokens -= trim
        callTokens = Math.max(0, callTokens - (overflow - trim))
      }
      const messagesTokens = Math.max(0, split.messages - callTokens - resultTokens)
      const toolScale = toolChars > 0 ? (callTokens + resultTokens) / (toolChars / 4) : 0
      const messageScale = messageChars > 0 ? messagesTokens / (messageChars / 4) : 0
      const tokensOf = (chars, scale) => Math.max(0, Math.round(chars / 4 * scale))
      return {
        callTokens,
        resultTokens,
        messagesTokens,
        toolTotal: split.tools + callTokens + resultTokens,
        calls: usage.calls,
        results: usage.results,
        userTokens: tokensOf(userChars, messageScale),
        noticeTokens: tokensOf(noticeChars, messageScale),
        checkpointTokens: tokensOf(checkpointChars, messageScale),
        assistantTokens: tokensOf(assistantChars, messageScale),
        reasoningTokens: tokensOf(reasoningChars, messageScale),
        byTool: (usage.byTool || [])
          .map(row => ({
            name: row.name,
            calls: row.calls,
            results: row.results,
            tokens: tokensOf(row.chars, toolScale),
          }))
          .filter(row => row.tokens > 0),
      }
    }

    /**
     * Sparkline of the context size per request: the line, the filled area and
     * the sampled dots the SVG draws. Values are prompt-side tokens, oldest
     * request first.
     */
    function growthChart(steps) {
      if (!Array.isArray(steps) || steps.length === 0) return null
      const values = steps.map(step => step.context)
      const width = 320
      const height = 72
      const pad = 6
      const min = Math.min(...values)
      const max = Math.max(...values)
      const span = max - min > 0 ? max - min : 1
      const x = index => (steps.length === 1 ? width / 2 : pad + index * (width - pad * 2) / (steps.length - 1))
      const y = value => height - pad - (value - min) / span * (height - pad * 2)
      const points = steps.map((step, index) => ({ x: x(index), y: y(step.context) }))
      const line = points
        .map((point, index) => (index === 0 ? 'M' : 'L') + point.x.toFixed(1) + ' ' + point.y.toFixed(1))
        .join(' ')
      const area = 'M' + points[0].x.toFixed(1) + ' ' + (height - pad)
        + points.map(point => ' L' + point.x.toFixed(1) + ' ' + point.y.toFixed(1)).join('')
        + ' L' + points[points.length - 1].x.toFixed(1) + ' ' + (height - pad) + ' Z'
      const stride = Math.max(1, Math.ceil(points.length / 90))
      const dots = points.filter((point, index) => index % stride === 0 || index === points.length - 1)
      return {
        width,
        height,
        line,
        area,
        dots,
        last: points[points.length - 1],
        min,
        max,
      }
    }

    function compactionRows(requests) {
      if (!Array.isArray(requests)) return []
      return requests
        .filter(request => request && request.purpose === 'compaction')
        .map(request => {
          const usage = request.usage && typeof request.usage === 'object' ? request.usage : null
          const input = usage
            ? (isNumber(usage.uncachedInputTokens) ? usage.uncachedInputTokens : 0)
              + (isNumber(usage.cacheReadTokens) ? usage.cacheReadTokens : 0)
              + (isNumber(usage.cacheWriteTokens) ? usage.cacheWriteTokens : 0)
            : undefined
          const output = usage && isNumber(usage.outputTokens) ? usage.outputTokens : undefined
          return {
            key: 'compaction:' + String(request.startSeq),
            seq: isNumber(request.startSeq) ? request.startSeq : undefined,
            turn: isNumber(request.turn) ? request.turn : null,
            time: isNumber(request.startedAt) ? request.startedAt : undefined,
            input: input && input > 0 ? input : undefined,
            output: output && output > 0 ? output : undefined,
          }
        })
    }

    // The client window holds the last turns only, so compactions from earlier
    // turns never reach useTrajectory(). These pages read the durable log
    // instead: read-only Remote calls, no model request, no Host state.
    const LOG_SCAN_PAGES = 60
    const LOG_SCAN_MESSAGES = 500
    // A read that fails before the Remote or the session log is ready is retried
    // with a growing delay, so the strip and the panel recover on their own.
    const LOG_SCAN_RETRIES = 6
    const LOG_SCAN_RETRY_MS = 2000
    // A finished turn's usage samples are all in the log by the time the
    // Session's running bit falls back to false, so that edge is the cue to
    // re-read the shared scan. A short settle keeps the read after the host's
    // final durability push.
    const TURN_END_RESCAN_DELAY_MS = 600
    const logScanCache = new Map()
    const logScanFailed = new Set()

    // A compaction replaces the loaded window, and the window is where the
    // prompt text used to come from, so a long session loses it. The text of the
    // newest prompt is kept here as well: an unreadable log or a reload still
    // shows the copy saved earlier in the same session.
    const SYSTEM_STORE_KEY = 'dsh-context-detail:system-prompts'
    const SYSTEM_STORE_SESSIONS = 8
    const SYSTEM_STORE_CHARS = 200000

    function readSystemStore() {
      try {
        if (typeof window === 'undefined' || !window.localStorage) return {}
        const raw = window.localStorage.getItem(SYSTEM_STORE_KEY)
        if (typeof raw !== 'string' || raw.length === 0) return {}
        const parsed = JSON.parse(raw)
        return parsed && typeof parsed === 'object' ? parsed : {}
      } catch (error) {
        return {}
      }
    }

    function savedSystemText(sessionId) {
      if (!sessionId) return null
      const entry = readSystemStore()[sessionId]
      if (!entry || typeof entry !== 'object') return null
      return typeof entry.text === 'string' && entry.text.length > 0 ? entry : null
    }

    function saveSystemText(sessionId, text, seq) {
      if (!sessionId || typeof text !== 'string' || text.length === 0) return
      const value = text.length > SYSTEM_STORE_CHARS ? text.slice(0, SYSTEM_STORE_CHARS) : text
      try {
        if (typeof window === 'undefined' || !window.localStorage) return
        const store = readSystemStore()
        const previous = store[sessionId]
        if (previous && previous.text === value) return
        store[sessionId] = {
          text: value,
          seq: isNumber(seq) ? seq : undefined,
          savedAt: Date.now(),
        }
        const kept = Object.entries(store)
          .sort((left, right) => ((right[1] && right[1].savedAt) || 0) - ((left[1] && left[1].savedAt) || 0))
          .slice(0, SYSTEM_STORE_SESSIONS)
        window.localStorage.setItem(SYSTEM_STORE_KEY, JSON.stringify(Object.fromEntries(kept)))
      } catch (error) {
        /* storage full or blocked: the session log still carries the text */
      }
    }

    // The panel remembers which of its two drawings was left on screen, so a
    // preference for the box grid survives a reload instead of resetting.
    const VIEW_STORE_KEY = 'dsh-context-detail:view'
    const VIEWS = ['bar', 'grid']

    function readView() {
      try {
        if (typeof window === 'undefined' || !window.localStorage) return 'bar'
        const stored = window.localStorage.getItem(VIEW_STORE_KEY)
        return VIEWS.includes(stored) ? stored : 'bar'
      } catch (error) {
        return 'bar'
      }
    }

    function saveView(view) {
      try {
        if (typeof window === 'undefined' || !window.localStorage) return
        if (VIEWS.includes(view)) window.localStorage.setItem(VIEW_STORE_KEY, view)
      } catch (error) {
        /* storage full or blocked: the panel still switches for this session */
      }
    }

    // The measurement base is one preference for the whole plugin: the strip,
    // the panel and every figure they print about occupancy speak the same base.
    // `pressure` is the harness measurement; `heuristic` is the estimate the
    // breakdown rows add up to. It is remembered like the view, and both
    // consumers subscribe to the same small store so switching from either one
    // redraws the other at once.
    const MODES = ['pressure', 'heuristic']
    const MODE_STORE_KEY = 'dsh-context-detail:mode'
    const DEFAULT_MODE = 'pressure'
    const modeListeners = new Set()

    function readMode() {
      try {
        if (typeof window === 'undefined' || !window.localStorage) return DEFAULT_MODE
        const stored = window.localStorage.getItem(MODE_STORE_KEY)
        return MODES.includes(stored) ? stored : DEFAULT_MODE
      } catch (error) {
        return DEFAULT_MODE
      }
    }

    function saveMode(mode) {
      try {
        if (typeof window === 'undefined' || !window.localStorage) return
        if (MODES.includes(mode)) window.localStorage.setItem(MODE_STORE_KEY, mode)
      } catch (error) {
        /* storage full or blocked: the choice still holds for this page */
      }
    }

    let preferredMode = readMode()

    function subscribeMode(listener) {
      modeListeners.add(listener)
      return () => { modeListeners.delete(listener) }
    }

    function modeSnapshot() {
      return preferredMode
    }

    function setMode(mode) {
      if (!MODES.includes(mode) || mode === preferredMode) return
      preferredMode = mode
      saveMode(mode)
      for (const listener of [...modeListeners]) listener()
    }

    function toggleMode() {
      setMode(preferredMode === 'pressure' ? 'heuristic' : 'pressure')
    }

    function resolveSessionRemote(ctx) {
      try {
        const bound = typeof ctx.get === 'function' ? ctx.get('remote.session') : undefined
        if (bound && typeof bound.events === 'function') return bound
      } catch (error) {
        /* the Remote is absent in profiles without the session controller */
      }
      const direct = ctx.remote && ctx.remote.session
      return direct && typeof direct.events === 'function' ? direct : null
    }

    /**
     * The address the session log has to be read with. A subagent Session is not
     * an ordinary Session: the Host rejects its own id (`session/agent-busy`)
     * and asks for the durable parent address instead, so the address the
     * session controller already holds is the one to send. Without a controller,
     * or before it knows the session, the plain id is the only address left.
     */
    function sessionAddressOf(ctx, sessionId) {
      const durable = address => {
        if (!address || typeof address !== 'object') return null
        if (typeof address.parentSessionId !== 'string' || typeof address.childSessionId !== 'string') return null
        return {
          kind: 'subagent',
          parentSessionId: address.parentSessionId,
          childSessionId: address.childSessionId,
          // "unknown" asks the Host to skip the mode comparison, which keeps
          // the read working while the descriptor has not arrived yet.
          mode: typeof address.mode === 'string' ? address.mode : 'unknown',
        }
      }
      try {
        const sessions = typeof ctx.get === 'function' ? ctx.get('sessions') : undefined
        if (sessions && typeof sessions === 'object') {
          // The binding holds the exact address the controller opens the log
          // with, so it wins over the catalog copy of the same address.
          if (typeof sessions.binding === 'function') {
            const binding = sessions.binding(sessionId)
            const session = binding && binding.session
            if (session && typeof session.sessionAddress === 'function') {
              const address = session.sessionAddress()
              if (address && typeof address === 'object' && address.kind === 'session') {
                return { kind: 'session', sessionId }
              }
              const exact = durable(address)
              if (exact !== null) return exact
            }
          }
          if (typeof sessions.subagentAddress === 'function') {
            const address = sessions.subagentAddress(sessionId)
            if (address && typeof address === 'object') {
              const catalogued = durable(address)
              if (catalogued !== null) return catalogued
              if (typeof address.kind === 'string') return address
            }
          }
        }
      } catch (error) {
        /* an unreachable controller leaves the plain session address */
      }
      return { kind: 'session', sessionId }
    }

    /** Build the panel rows from the compaction events a page carried. */
    function logCompactionRows(starts, summaries) {
      const rows = []
      for (const event of starts.values()) {
        const data = event.data && typeof event.data === 'object' ? event.data : {}
        const id = typeof data.compactionId === 'string' ? data.compactionId : ''
        const summary = summaries.get(id) || null
        rows.push({
          key: 'log:' + String(event.seq),
          seq: event.seq,
          turn: isNumber(data.turn) ? data.turn : null,
          time: isNumber(event.time) ? event.time : undefined,
          input: summary && isNumber(summary.input) ? summary.input : undefined,
          output: summary && isNumber(summary.output)
            ? summary.output
            : (summary && summary.chars > 0 ? Math.round(summary.chars / 4) : undefined),
          compacted: summary && isNumber(summary.compacted) ? summary.compacted : undefined,
          items: summary && isNumber(summary.items) ? summary.items : undefined,
          fromLog: true,
        })
      }
      rows.sort((left, right) => right.seq - left.seq)
      return rows
    }

    /** Surface event types whose model-visible content the panel can measure. */
    const LOG_SURFACE_TYPES = new Set([
      'system/message',
      'developer/message',
      'user/message',
      'assistant/message',
      'tool/result',
    ])

    /** Mark the log positions a replacement removed from the model surface. */
    function markReplaced(op, dead) {
      if (!op || typeof op !== 'object') return
      const start = isNumber(op.startSeq) ? op.startSeq : undefined
      if (start === undefined) return
      const end = isNumber(op.endSeq) ? op.endSeq : start
      for (let seq = start; seq <= end && seq - start < 20000; seq += 1) dead.add(seq)
    }

    /** Mark the log positions a compaction event shadowed. */
    function markShadowed(event, dead) {
      const data = event.data && typeof event.data === 'object' ? event.data : {}
      if (Array.isArray(data.shadowedSeqs)) {
        for (const seq of data.shadowedSeqs) if (isNumber(seq)) dead.add(seq)
        return
      }
      const range = data.shadowedRange
      if (range && typeof range === 'object' && isNumber(range.start) && isNumber(range.end)) {
        for (let seq = range.start; seq <= range.end && seq - range.start < 20000; seq += 1) dead.add(seq)
      }
    }

    /** Text length of one rendered content block list. */
    function blocksChars(blocks) {
      let chars = 0
      for (const block of Array.isArray(blocks) ? blocks : []) {
        if (!block || typeof block !== 'object') continue
        if (block.type === 'text' || block.type === 'reasoning') {
          chars += typeof block.text === 'string' ? block.text.length : 0
        } else if (block.type === 'tool-call') {
          chars += (typeof block.name === 'string' ? block.name.length : 0)
            + (typeof block.arguments === 'string' ? block.arguments.length : safeStringify(block.arguments).length)
        } else {
          chars += safeStringify(block).length
        }
      }
      return chars
    }

    /** The rendered system text of a content block list. */
    function textOfBlocks(blocks) {
      return (Array.isArray(blocks) ? blocks : [])
        .map(block => (block && typeof block.text === 'string' ? block.text : ''))
        .join('\n\n')
    }

    /** The model-visible message one surface event derives to. */
    function surfaceMessage(event) {
      if (event.type === 'user/message') return event.data
      const data = event.data
      return data && typeof data === 'object' ? data.message : null
    }

    /** Measure what one surface event contributes to the loaded log. */
    function logSurfaceEntry(event) {
      const message = surfaceMessage(event)
      if (!message || typeof message !== 'object') return null
      const blocks = Array.isArray(message.content) ? message.content : []
      const entry = { type: event.type, text: '', chars: 0, reasoningChars: 0, calls: null, resultCallId: '' }
      if (event.type === 'assistant/message') {
        for (const block of blocks) {
          if (!block || typeof block !== 'object') continue
          if (block.type === 'text') entry.chars += typeof block.text === 'string' ? block.text.length : 0
          else if (block.type === 'reasoning') {
            entry.reasoningChars += typeof block.text === 'string' ? block.text.length : 0
          } else if (block.type === 'tool-call') {
            if (entry.calls === null) entry.calls = []
            entry.calls.push({
              callId: typeof block.id === 'string' ? block.id : '',
              name: typeof block.name === 'string' ? block.name : '',
              chars: (typeof block.name === 'string' ? block.name.length : 0)
                + (typeof block.arguments === 'string' ? block.arguments.length : safeStringify(block.arguments).length),
            })
          } else entry.chars += safeStringify(block).length
        }
        return entry
      }
      entry.chars = blocksChars(blocks)
      if (event.type === 'system/message') entry.text = textOfBlocks(blocks)
      if (event.type === 'user/message') {
        // The harness writes part of its own content as user messages: the
        // <system-reminder> block of every turn, the runtime and time context,
        // the skill catalog, the job and subagent notices and the compaction
        // checkpoints. Only a message the person typed carries the `user`
        // source, so the source — not the reminder marker alone — tells them
        // apart: a harness notice without a reminder is still the harness.
        const sourceKind = event.data && event.data.source && typeof event.data.source.kind === 'string'
          ? event.data.source.kind
          : ''
        entry.kind = sourceKind === 'compact-checkpoint'
          ? 'checkpoint'
          : (sourceKind === '' || sourceKind === 'user' ? 'prompt' : 'notice')
        // The skill catalog travels inside a reminder, not inside the system
        // prompt, so the share it takes is measured from the block itself.
        entry.skillChars = 0
        for (const block of blocks) {
          if (!block || typeof block.text !== 'string') continue
          if (block.text.includes('<compacted-summary>')) {
            entry.kind = 'checkpoint'
            break
          }
          if (block.text.includes('<system-reminder>')) entry.kind = 'notice'
          if (block.text.includes('<available_skills>')) {
            const open = block.text.indexOf('<available_skills>')
            const close = block.text.indexOf('</available_skills>')
            entry.skillChars += close > open ? (close + 19) - open : block.text.length - open
          }
        }
      }
      if (event.type === 'tool/result') {
        entry.resultCallId = typeof message.toolCallId === 'string' && message.toolCallId.length > 0
          ? message.toolCallId
          : (message.source && typeof message.source.callId === 'string' ? message.source.callId : '')
      }
      return entry
    }

    /** Fold the collected surface entries into the panel totals and per-tool rows. */
    function foldLogSurface(surface, dead, callNames, turns) {
      const usage = {
        turns,
        calls: 0,
        callChars: 0,
        results: 0,
        resultChars: 0,
        userChars: 0,
        userCount: 0,
        noticeChars: 0,
        noticeCount: 0,
        checkpointChars: 0,
        checkpointCount: 0,
        assistantChars: 0,
        assistantCount: 0,
        reasoningChars: 0,
        reasoningCount: 0,
        developerChars: 0,
        developerCount: 0,
        skillChars: 0,
        skillCount: 0,
        byTool: [],
      }
      const tools = new Map()
      const toolRow = name => {
        const row = tools.get(name) || { name, calls: 0, callChars: 0, results: 0, resultChars: 0 }
        tools.set(name, row)
        return row
      }
      for (const [seq, entry] of surface) {
        if (dead.has(seq)) continue
        if (entry.type === 'user/message') {
          if (entry.kind === 'checkpoint') {
            usage.checkpointChars += entry.chars
            usage.checkpointCount += 1
          } else if (entry.kind === 'notice') {
            usage.noticeChars += entry.chars
            usage.noticeCount += 1
            if (entry.skillChars > 0) {
              usage.skillChars += entry.skillChars
              usage.skillCount += 1
            }
          } else {
            usage.userChars += entry.chars
            usage.userCount += 1
          }
        } else if (entry.type === 'developer/message') {
          usage.developerChars += entry.chars
          usage.developerCount += 1
        } else if (entry.type === 'assistant/message') {
          usage.assistantChars += entry.chars
          usage.assistantCount += 1
          if (entry.reasoningChars > 0) {
            usage.reasoningChars += entry.reasoningChars
            usage.reasoningCount += 1
          }
          for (const call of entry.calls || []) {
            usage.calls += 1
            usage.callChars += call.chars
            const row = toolRow(call.name || '—')
            row.calls += 1
            row.callChars += call.chars
          }
        } else if (entry.type === 'tool/result') {
          usage.results += 1
          usage.resultChars += entry.chars
          const name = (entry.resultCallId && callNames.get(entry.resultCallId)) || '—'
          const row = toolRow(name)
          row.results += 1
          row.resultChars += entry.chars
        }
      }
      usage.byTool = [...tools.values()]
        .map(row => ({ ...row, chars: row.callChars + row.resultChars }))
        .filter(row => row.chars > 0)
        .sort((left, right) => right.chars - left.chars)
      return usage
    }

    /**
     * Prompt-cache hit of the newest turn, from the provider usage samples the
     * log records for its assistant settlements.
     */
    function summarizeTurnUsage(turnUsage) {
      if (!turnUsage || turnUsage.size === 0) return null
      const turns = new Map()
      for (const row of turnUsage.values()) {
        const entry = turns.get(row.turn) || { turn: row.turn, uncached: 0, read: 0, write: 0, output: 0 }
        entry.uncached += row.uncached
        entry.read += row.read
        entry.write += row.write
        entry.output += row.output
        turns.set(row.turn, entry)
      }
      let last = null
      for (const entry of turns.values()) if (last === null || entry.turn > last.turn) last = entry
      if (last === null) return null
      const denominator = last.read + last.write + last.uncached
      return {
        turn: last.turn,
        uncached: last.uncached,
        read: last.read,
        write: last.write,
        output: last.output,
        hit: denominator > 0 ? last.read / denominator * 100 : undefined,
      }
    }

    /**
     * Fold the system messages that still survive on the surface into the
     * instructions in force, the notices they carry and the prompt text.
     * It replays the section metadata each one carries — identity, per-tool
     * rules, MCP server instructions, skill/agent catalogs — so the panel can
     * price every source still contributing to the prompt: `reset` replaces the
     * whole set, `retired`/`cleared` removes a source, `team:policy` and other
     * appended sections join it in order, and `noticeIndex` blocks are the
     * replacement notices counted apart from the sources.
     *
     * DSH can update the system prompt without rewriting it: an appended
     * `system/message` may add or retire sections, and the blocks it flags with
     * `noticeIndex` announce the change. That appended message is part of the
     * prompt, not a notice by itself — a new `team:policy` section must count
     * under Agents, and a prompt that was only appended to must keep the full
     * text. Only the flagged replacement notices (and any block no section
     * claims) are printed under Added notices. Old emissions that a compaction
     * shadowed or a replacement removed are already absent from `nodes`, so
     * notices they carried cannot leak into the current prompt.
     */
    function foldSystemNodes(nodes) {
      const ordered = (Array.isArray(nodes) ? nodes : [])
        .filter(node => node && isNumber(node.seq))
        .sort((left, right) => left.seq - right.seq)
      if (ordered.length === 0) return null
      const state = new Map()
      const notices = []
      const texts = []
      let totalChars = 0
      let noticeChars = 0
      for (const node of ordered) {
        if (typeof node.text === 'string' && node.text.length > 0) texts.push(node.text)
        totalChars += isNumber(node.chars) ? node.chars : 0
        const meta = Array.isArray(node.sectionsMeta) ? node.sectionsMeta : null
        if (meta === null) continue
        if (node.reset === true) state.clear()
        const blockChars = Array.isArray(node.blockChars) ? node.blockChars : []
        const blockTexts = Array.isArray(node.blockTexts) ? node.blockTexts : []
        const content = new Set()
        const flagged = new Set()
        for (const section of meta) {
          if (!section || typeof section !== 'object') continue
          const name = typeof section.name === 'string' ? section.name : ''
          for (const index of Array.isArray(section.noticeIndex) ? section.noticeIndex : []) {
            if (isNumber(index)) flagged.add(index)
          }
          if (name.length === 0) continue
          if (section.state === 'retired' || section.state === 'cleared') {
            state.delete(name)
            continue
          }
          const index = isNumber(section.contentIndex) ? section.contentIndex : -1
          if (index >= 0 && index < blockChars.length) content.add(index)
          state.set(name, {
            name,
            order: isNumber(section.order) ? section.order : 0,
            chars: index >= 0 && index < blockChars.length ? blockChars[index] : 0,
          })
        }
        // A block outside every live section and every flagged notice is still
        // prompt text DSH sends, so it is reported as a notice instead of lost.
        for (let index = 0; index < blockChars.length; index += 1) {
          if (!content.has(index)) flagged.add(index)
        }
        for (const index of [...flagged].sort((left, right) => left - right)) {
          if (index < 0 || index >= blockChars.length) continue
          // A block that belongs to a live section is prompt text, not a notice.
          if (content.has(index)) continue
          const chars = blockChars[index]
          noticeChars += chars
          notices.push({
            key: 'notice:' + String(node.seq) + ':' + String(index),
            seq: node.seq,
            label: noticeLabel(blockTexts[index]) || '—',
            chars,
            time: isNumber(node.time) ? node.time : undefined,
          })
        }
      }
      const sections = [...state.values()]
        .sort((left, right) => left.order - right.order || left.name.localeCompare(right.name))
      const mainChars = Math.max(0, totalChars - noticeChars)
      const newest = ordered[ordered.length - 1]
      return {
        sections,
        noticeChars,
        notices: notices.sort((left, right) => right.seq - left.seq || left.key.localeCompare(right.key)),
        split: {
          mainChars,
          mainSeq: newest.seq,
          text: texts.join('\n\n'),
          noticeChars,
          noticeCount: notices.length,
          blocks: notices
            .slice()
            .sort((left, right) => right.seq - left.seq || left.key.localeCompare(right.key))
            .map(notice => ({ key: notice.key, label: notice.label, chars: notice.chars, time: notice.time })),
        },
      }
    }

    /**
     * Walk the session log backwards, one page at a time, collecting events.
     * The address comes from the session controller, so a subagent Session is
     * read through its durable parent address instead of its own id.
     */
    async function scanSessionLog(remote, sessionId, address, signal, onProgress) {
      const starts = new Map()
      const summaries = new Map()
      const systems = []
      const surface = new Map()
      const dead = new Set()
      const callNames = new Map()
      const turnUsage = new Map()
      const subagents = []
      let turns = 0
      // The newest request header carries the effective tool catalog. It is a
      // log-only event, so the scan keeps it for panels whose loaded window no
      // longer holds the latest request prompt (a compaction or a reload).
      let latestTools
      let latestToolsSeq
      let beforeSeq
      for (let page = 0; page < LOG_SCAN_PAGES; page += 1) {
        const request = {
          address,
          maxMessages: LOG_SCAN_MESSAGES,
          turnWindow: { minMessages: 50, minTurns: 2 },
        }
        if (beforeSeq !== undefined) request.beforeSeq = beforeSeq
        const response = await remote.events(request, signal)
        // Remote methods answer `{ ok, value }`; a bare page is accepted too.
        const result = response && response.ok === true ? response.value : response
        if (response && response.ok === false) {
          throw new Error('session/events ' + String((response.error && response.error.code) || 'failed'))
        }
        if (!result || !Array.isArray(result.records)) break
        let oldest
        for (const record of result.records) {
          const event = record && record.event
          if (!event || typeof event.type !== 'string' || !isNumber(event.seq)) continue
          if (oldest === undefined || event.seq < oldest) oldest = event.seq
          if (event.type === 'turn/start') {
            turns += 1
            continue
          }
          if (event.type === 'request/header') {
            const data = event.data && typeof event.data === 'object' ? event.data : {}
            const header = data.header && typeof data.header === 'object' ? data.header : null
            const tools = header && Array.isArray(header.tools) ? header.tools : null
            if (tools !== null && tools.length > 0
              && (latestToolsSeq === undefined || event.seq > latestToolsSeq)) {
              latestTools = tools
              latestToolsSeq = event.seq
            }
            continue
          }
          if (event.type === 'compaction/start') {
            starts.set(event.seq, event)
            continue
          }
          if (event.type === 'compaction/summary' || event.type === 'compaction/prune') {
            markShadowed(event, dead)
            if (event.type === 'compaction/summary') {
              const data = event.data && typeof event.data === 'object' ? event.data : {}
              const id = typeof data.compactionId === 'string' ? data.compactionId : ''
              const text = Array.isArray(data.summary)
                ? data.summary.map(block => (block && typeof block.text === 'string' ? block.text : '')).join('')
                : ''
              // The summary event is the only record of how much history the
              // compaction actually replaced: `shadowedTokenCount` is the
              // estimated size of everything it removed, and `shadowedSeqs`
              // names each of those surface nodes.
              const sample = data.usage && typeof data.usage === 'object' ? data.usage : null
              const promptTokens = sample === null
                ? 0
                : (isNumber(sample.inputTokens) ? sample.inputTokens : 0)
                  + (isNumber(sample.cacheReadTokens) ? sample.cacheReadTokens : 0)
                  + (isNumber(sample.cacheWriteTokens) ? sample.cacheWriteTokens : 0)
              const summaryTokens = sample !== null && isNumber(sample.outputTokens) ? sample.outputTokens : 0
              if (id) {
                summaries.set(id, {
                  chars: text.length,
                  input: promptTokens > 0 ? promptTokens : undefined,
                  output: summaryTokens > 0 ? summaryTokens : undefined,
                  compacted: isNumber(data.shadowedTokenCount) && data.shadowedTokenCount > 0
                    ? data.shadowedTokenCount
                    : undefined,
                  items: Array.isArray(data.shadowedSeqs) && data.shadowedSeqs.length > 0
                    ? data.shadowedSeqs.length
                    : undefined,
                })
              }
            }
            continue
          }
          if (event.type === 'subagent/catalog' || event.type === 'subagent/descriptor') {
            const data = event.data && typeof event.data === 'object' ? event.data : {}
            const label = typeof data.label === 'string' ? data.label : ''
            const description = typeof data.description === 'string' ? data.description : ''
            const agentId = typeof data.childId === 'string'
              ? data.childId
              : (typeof data.agentId === 'string' ? data.agentId : '')
            if (label.length > 0 || description.length > 0 || agentId.length > 0) {
              subagents.push({
                key: event.type + ':' + String(event.seq),
                label: label || agentId || '—',
                chars: label.length + description.length,
              })
            }
            continue
          }
          if (event.type === 'tool/call') {
            const data = event.data && typeof event.data === 'object' ? event.data : {}
            if (typeof data.callId === 'string' && typeof data.name === 'string' && data.name.length > 0) {
              callNames.set(data.callId, data.name)
            }
            continue
          }
          if (event.type === 'assistant/message') {
            const data = event.data && typeof event.data === 'object' ? event.data : {}
            const sample = data.usage && typeof data.usage === 'object' ? data.usage : null
            if (sample !== null && isNumber(data.turn)) {
              const step = isNumber(data.step) ? data.step : 0
              const key = data.turn + ':' + step
              const previous = turnUsage.get(key)
              if (previous === undefined || previous.seq < event.seq) {
                turnUsage.set(key, {
                  seq: event.seq,
                  turn: data.turn,
                  step,
                  time: isNumber(event.time) ? event.time : undefined,
                  uncached: isNumber(sample.inputTokens) ? sample.inputTokens : 0,
                  read: isNumber(sample.cacheReadTokens) ? sample.cacheReadTokens : 0,
                  write: isNumber(sample.cacheWriteTokens) ? sample.cacheWriteTokens : 0,
                  output: isNumber(sample.outputTokens) ? sample.outputTokens : 0,
                })
              }
            }
          }
          if (!LOG_SURFACE_TYPES.has(event.type) || event.surfaceOp === undefined) continue
          markReplaced(event.surfaceOp, dead)
          const entry = logSurfaceEntry(event)
          if (entry === null) continue
          surface.set(event.seq, entry)
          if (entry.calls !== null) {
            for (const call of entry.calls) {
              if (call.callId.length > 0 && call.name.length > 0) callNames.set(call.callId, call.name)
            }
          }
          if (event.type === 'system/message') {
            const data = event.data && typeof event.data === 'object' ? event.data : {}
            const message = data.message && typeof data.message === 'object' ? data.message : {}
            const source = message.source && typeof message.source === 'object' ? message.source : null
            const blocks = Array.isArray(message.content) ? message.content : []
            systems.push({
              seq: event.seq,
              chars: entry.chars,
              text: entry.text,
              time: isNumber(event.time) ? event.time : undefined,
              label: noticeLabel(entry.text),
              op: event.surfaceOp,
              reset: source !== null && source.reset === true,
              sectionsMeta: source !== null && Array.isArray(source.sections) ? source.sections : null,
              blockChars: blocks.map(block => (block && typeof block.text === 'string' ? block.text.length : 0)),
              blockTexts: blocks.map(block => (block && typeof block.text === 'string' ? block.text : '')),
            })
          }
        }
        if (onProgress) onProgress(logCompactionRows(starts, summaries))
        if (result.hasMore !== true || result.records.length === 0) break
        if (oldest === undefined) break
        if (beforeSeq !== undefined && oldest >= beforeSeq) break
        beforeSeq = oldest
      }
      const liveSystems = systems.filter(node => !dead.has(node.seq))
      const usage = foldLogSurface(surface, dead, callNames, turns)
      usage.lastTurn = summarizeTurnUsage(turnUsage)
      // Fold only the system messages that still survive on the surface: the
      // sources that contribute to the current prompt, the notices they carry
      // and the full prompt text DSH sends.
      const folded = foldSystemNodes(liveSystems)
      usage.sections = folded === null ? { sections: [], noticeChars: 0 } : { sections: folded.sections, noticeChars: folded.noticeChars }
      // One row per agent the session registered, newest last.
      usage.subagents = subagents
      // Prompt size of every request, oldest first: the context growth series.
      usage.steps = [...turnUsage.values()]
        .sort((left, right) => left.seq - right.seq)
        .map(row => ({
          seq: row.seq,
          turn: row.turn,
          step: row.step,
          time: row.time,
          context: row.uncached + row.read + row.write,
          output: row.output,
        }))
      return {
        compactions: logCompactionRows(starts, summaries),
        systems: liveSystems,
        // Every system emission, including the ones a compaction shadowed, so
        // the panel can still show the text of the newest prompt when the live
        // surface no longer holds it.
        systemNodes: systems,
        split: folded === null ? null : folded.split,
        tools: latestTools,
        // Tools the request declared but did not send in full: their schemas
        // would enter the prompt only on demand.
        deferredTools: Array.isArray(latestTools)
          ? latestTools.filter(tool => tool && tool.deferLoading === true)
          : [],
        usage,
      }
    }

    /**
     * One shared, cached session-log scan for the strip and the panel; the second
     * consumer waits for the first instead of walking the log again.
     */
    const logScanPending = new Map()

    function ensureLogScan(ctx, sessionId, onProgress) {
      const cached = logScanCache.get(sessionId)
      if (cached !== undefined) return Promise.resolve(cached)
      if (logScanFailed.has(sessionId)) return Promise.reject(new Error('session log unavailable'))
      const existing = logScanPending.get(sessionId)
      if (existing !== undefined) {
        if (typeof onProgress === 'function') existing.listeners.push(onProgress)
        return existing.promise
      }
      const remote = resolveSessionRemote(ctx)
      if (remote === null) {
        logScanFailed.add(sessionId)
        return Promise.reject(new Error('session events Remote unavailable'))
      }
      const listeners = typeof onProgress === 'function' ? [onProgress] : []
      const address = sessionAddressOf(ctx, sessionId)
      const promise = scanSessionLog(remote, sessionId, address, new AbortController().signal, rows => {
        for (const listener of listeners) {
          try {
            listener(rows)
          } catch (error) {
            /* a consumer render error must not abort the shared scan */
          }
        }
      }).then(result => {
        const foldedFallback = result.split === undefined ? foldSystemNodes(result.systems) : null
        const split = result.split !== undefined ? result.split : (foldedFallback === null ? null : foldedFallback.split)
        const next = {
          compactions: result.compactions,
          split,
          systemText: split && typeof split.text === 'string' ? split.text : '',
          tools: Array.isArray(result.tools) ? result.tools : null,
          deferredTools: Array.isArray(result.deferredTools) ? result.deferredTools : [],
          usage: result.usage,
        }
        logScanCache.set(sessionId, next)
        logScanPending.delete(sessionId)
        return next
      }).catch(error => {
        logScanFailed.add(sessionId)
        logScanPending.delete(sessionId)
        throw error
      })
      logScanPending.set(sessionId, { promise, listeners })
      return promise
    }

    // Every mounted consumer shares one read per session. A read taken before
    // the session had a turn to measure would otherwise stay cached for the rest
    // of the page — a fresh session has no compaction to watch, so nothing asked
    // for a second read. The panel drops that read when the history moves past
    // the turn it measured and tells every consumer to read again.
    const logScanListeners = new Map()

    function onLogScan(sessionId, listener) {
      if (!sessionId) return () => {}
      let set = logScanListeners.get(sessionId)
      if (set === undefined) {
        set = new Set()
        logScanListeners.set(sessionId, set)
      }
      set.add(listener)
      return () => {
        const current = logScanListeners.get(sessionId)
        if (current === undefined) return
        current.delete(listener)
        if (current.size === 0) logScanListeners.delete(sessionId)
      }
    }

    function invalidateLogScan(sessionId) {
      if (!sessionId) return
      logScanCache.delete(sessionId)
      logScanFailed.delete(sessionId)
      const set = logScanListeners.get(sessionId)
      if (set === undefined) return
      for (const listener of [...set]) {
        try {
          listener()
        } catch (error) {
          /* one consumer failing must not stop the others */
        }
      }
    }

    // The running bit is shared by both consumers: remember what this page last
    // saw for a session so an idle read cached before a turn ended is still
    // recognised when a consumer remounts after the turn.
    const sessionRunningSeen = new Map()
    const turnEndRescanTimers = new Map()

    /** Coalesce the per-session re-read the strip and the panel both ask for. */
    function scheduleTurnEndRescan(sessionId) {
      if (!sessionId || turnEndRescanTimers.has(sessionId)) return
      const timer = setTimeout(() => {
        turnEndRescanTimers.delete(sessionId)
        // A queued prompt can open the next turn before the settle elapses;
        // leave that turn alone and let its own end schedule the read.
        if (sessionRunningSeen.get(sessionId) === true) return
        invalidateLogScan(sessionId)
      }, TURN_END_RESCAN_DELAY_MS)
      turnEndRescanTimers.set(sessionId, timer)
    }

    /**
     * Re-read the shared log scan when a running turn ends, so the per-turn
     * cache hit and the log-backed rows show the finished turn instead of the
     * last read taken while it was still streaming, without waiting for the
     * next prompt. Both the strip and the panel use this, so the chip stays
     * current with the panel closed.
     */
    function useTurnEndRescan(props) {
      const sessionId = props.sessionId
      const useSession = props.useSession
      const running = useSession ? useSession(snapshot => (snapshot ? snapshot.running : undefined)) : undefined
      React.useEffect(() => {
        if (!sessionId) return
        if (running === true) {
          sessionRunningSeen.set(sessionId, true)
          return
        }
        if (running !== false) return
        if (sessionRunningSeen.get(sessionId) === true) scheduleTurnEndRescan(sessionId)
        sessionRunningSeen.set(sessionId, false)
      }, [sessionId, running])
      return running
    }

    /** Newest turn the loaded history knows, which a fresh read has to cover. */
    function newestTurn(requests) {
      if (!Array.isArray(requests)) return undefined
      let turn
      for (const request of requests) {
        if (!request || !isNumber(request.turn)) continue
        turn = turn === undefined ? request.turn : Math.max(turn, request.turn)
      }
      return turn
    }

    /** Turn the cached read measured, or undefined when it saw no usage sample. */
    function scannedTurn(scan) {
      const lastTurn = scan && scan.usage && scan.usage.lastTurn ? scan.usage.lastTurn : null
      return lastTurn && isNumber(lastTurn.turn) ? lastTurn.turn : undefined
    }

    /** First meaningful line of a notice, without the boilerplate prefix. */
    function noticeLabel(text) {
      const line = String(text || '').split('\n').find(part => part.trim().length > 0) || ''
      const trimmed = line.trim()
      const replaced = /^The following replaces the earlier instructions from\s+(.+?)\.?$/i.exec(trimmed)
      if (replaced) return replaced[1].trim()
      return trimmed
    }

    /**
     * Join the window rows with the log rows, newest first, one row per
     * compaction. The two sources describe the same event from different
     * sides: the window request carries the summarization call's own usage,
     * while the log summary carries the measured size of the history it
     * replaced, so the fields merge instead of one row shadowing the other.
     */
    function mergeCompactions(windowRows, logRows) {
      const merged = []
      const bySeq = new Map()
      for (const row of windowRows) {
        if (!isNumber(row.seq)) {
          merged.push(row)
          continue
        }
        const copy = { ...row }
        bySeq.set(row.seq, copy)
        merged.push(copy)
      }
      for (const row of logRows || []) {
        if (!isNumber(row.seq)) {
          merged.push(row)
          continue
        }
        const existing = bySeq.get(row.seq)
        if (existing === undefined) {
          const copy = { ...row }
          bySeq.set(row.seq, copy)
          merged.push(copy)
          continue
        }
        for (const key of ['input', 'output', 'compacted', 'items', 'time', 'turn']) {
          if (existing[key] === undefined && row[key] !== undefined) existing[key] = row[key]
        }
        if (row.fromLog === true) existing.fromLog = true
      }
      merged.sort((left, right) => {
        const leftSeq = isNumber(left.seq) ? left.seq : 0
        const rightSeq = isNumber(right.seq) ? right.seq : 0
        if (leftSeq !== rightSeq) return rightSeq - leftSeq
        const leftTime = isNumber(left.time) ? left.time : 0
        const rightTime = isNumber(right.time) ? right.time : 0
        return rightTime - leftTime
      })
      return merged
    }

    /**
     * A compaction that finished after this page read the log leaves a row in
     * the loaded window but none in the cached scan, so the panel would show the
     * summarization request instead of what the compaction measured. The
     * sequence number of the newest such row is the signal to read the log
     * again, which keeps every later compaction as complete as the first one.
     */
    function missingCompactionSeq(requests, logRows) {
      if (!Array.isArray(requests) || !Array.isArray(logRows)) return undefined
      const known = new Set()
      for (const row of logRows) if (row && isNumber(row.seq)) known.add(row.seq)
      let missing
      for (const request of requests) {
        if (!request || request.purpose !== 'compaction') continue
        // A running compaction has no summary event yet; wait for it to finish.
        if (request.status === 'running') continue
        if (!isNumber(request.startSeq)) continue
        if (known.has(request.startSeq)) continue
        if (missing === undefined || request.startSeq > missing) missing = request.startSeq
      }
      return missing
    }

    function latestPrompt(requests) {
      if (!Array.isArray(requests)) return null
      for (let index = requests.length - 1; index >= 0; index -= 1) {
        const request = requests[index]
        if (request && request.purpose === 'assistant' && request.prompt) return request.prompt
      }
      return null
    }

    /**
     * The prompt text the panel shows, with the source it came from.
     *
     * DSH can update the prompt by appending a system message instead of
     * rewriting it: the loaded window then holds each message separately and
     * the newest one is only the update, not the whole prompt. The session log
     * folds every surviving system message in order, so it is the complete
     * prompt; it wins whenever it is at least as new as the loaded window. A
     * long Session whose history was compacted keeps the text in the log, and
     * the copy saved from an earlier visit is the last resort.
     */
    function resolveSystemText(prompt, trajectory, logScan, sessionId, logState) {
      let windowText = ''
      let windowSeq
      if (prompt && typeof prompt.system === 'string' && prompt.system.length > 0) {
        windowText = prompt.system
      } else {
        const nodes = trajectory && Array.isArray(trajectory.systemPrompts) ? trajectory.systemPrompts : []
        for (let index = nodes.length - 1; index >= 0; index -= 1) {
          const node = nodes[index]
          if (node && typeof node.text === 'string' && node.text.length > 0) {
            windowText = node.text
            windowSeq = isNumber(node.seq) ? node.seq : undefined
            break
          }
        }
      }
      const fromLog = logScan && typeof logScan.systemText === 'string' ? logScan.systemText : ''
      const logSeq = logScan && logScan.split && isNumber(logScan.split.mainSeq) ? logScan.split.mainSeq : undefined
      const logIsCurrent = fromLog.length > 0
        && (windowText.length === 0 || windowSeq === undefined || logSeq === undefined || logSeq >= windowSeq)
      if (logIsCurrent) {
        return { text: fromLog, source: 'log', seq: logSeq }
      }
      if (windowText.length > 0) {
        return { text: windowText, source: 'window', seq: windowSeq }
      }
      // The saved copy is the last resort, once the log has been read: before
      // that the scan simply has not finished, so it must not report the copy.
      const saved = logState === 'done' || logState === 'failed' ? savedSystemText(sessionId) : null
      if (saved !== null) {
        return { text: saved.text, source: 'saved', seq: isNumber(saved.seq) ? saved.seq : undefined }
      }
      return { text: '', source: 'none', seq: undefined }
    }

    /**
     * Cut the measured window into the sources the session log can attribute.
     *
     * The three measured buckets stay exact: the system prompt is distributed
     * over the sections that survive in the prompt, the tool catalog over the
     * schemas the request carried, and the messages over the text the log holds
     * for each kind of message. Every family adds up to its measured bucket, so
     * the rows sum to the window instead of each claiming the whole of it.
     *
     * @returns composition rows, the two deferred figures and the accounting
     *   rows; `null` before the projection reports a split.
     */
    function composition(input) {
      const split = input.split
      if (!split) return null
      const usage = input.usage && typeof input.usage === 'object' ? input.usage : {}
      const sectionInfo = usage.sections && typeof usage.sections === 'object' ? usage.sections : null
      const sections = sectionInfo && Array.isArray(sectionInfo.sections) ? sectionInfo.sections : []
      const tools = Array.isArray(input.tools) ? input.tools : []
      const capacity = input.capacity

      // ----- system family: the sources that survive in the prompt
      let systemChars = 0
      let mcpChars = 0
      let agentChars = 0
      for (const section of sections) {
        const name = typeof section.name === 'string' ? section.name : ''
        const chars = isNumber(section.chars) ? section.chars : 0
        if (name.startsWith('mcp:') || name === 'mcp-resource-servers') mcpChars += chars
        else if (/^(agent|subagent|custom-agent|team)/.test(name)) agentChars += chars
        else systemChars += chars
      }
      const noticeChars = sectionInfo && isNumber(sectionInfo.noticeChars) ? sectionInfo.noticeChars : 0
      const developerChars = isNumber(usage.developerChars) ? usage.developerChars : 0
      const noSections = systemChars + mcpChars + agentChars + noticeChars <= 0
      const systemSourceChars = systemChars + mcpChars + agentChars + noticeChars
      const systemShare = chars => (noSections || systemSourceChars <= 0
        ? 0
        : split.system * chars / systemSourceChars)

      // ----- tools family: the catalog the request carried
      const active = []
      let activeChars = 0
      let deferredChars = 0
      for (const tool of tools) {
        const chars = safeStringify(tool).length
        if (tool && tool.deferLoading === true) {
          deferredChars += chars
          continue
        }
        active.push({ name: typeof tool.name === 'string' ? tool.name : '', chars })
        activeChars += chars
      }
      let mcpToolChars = 0
      let otherToolChars = 0
      for (const entry of active) {
        if (/^mcp__/.test(entry.name)) mcpToolChars += entry.chars
        else otherToolChars += entry.chars
      }
      const toolChars = mcpToolChars + otherToolChars
      const toolShare = chars => (toolChars <= 0 || split.tools <= 0 ? 0 : split.tools * chars / toolChars)
      const deferredTokens = deferredChars > 0
        ? (activeChars > 0 ? split.tools * deferredChars / activeChars : deferredChars / 4)
        : 0

      // ----- messages family: everything the model reads as a message
      // The measured messages bucket carries the tool calls and their results,
      // so re-cut it from the session log: Tools keeps the catalog and adds the
      // call arguments and result content, and Messages keeps conversation only.
      const toolSummary = toolUsageTokens(usage, split)
      const callTokens = toolSummary !== null ? toolSummary.callTokens : 0
      const resultTokens = toolSummary !== null ? toolSummary.resultTokens : 0
      const toolCallTokens = callTokens + resultTokens
      const messagesTokens = toolSummary !== null ? toolSummary.messagesTokens : split.messages
      const number = value => (isNumber(value) ? value : 0)
      const userChars = number(usage.userChars)
      const assistantChars = number(usage.assistantChars) + number(usage.reasoningChars)
      const checkpointChars = number(usage.checkpointChars)
      const skillChars = Math.min(number(usage.skillChars), number(usage.noticeChars))
      const plainNoticeChars = Math.max(0, number(usage.noticeChars) - skillChars)
      const messageChars = userChars + assistantChars + checkpointChars
        + plainNoticeChars + skillChars + developerChars
      const messageShare = chars => (messageChars <= 0 ? 0 : messagesTokens * chars / messageChars)

      // The rows are grouped by family, in the same order as the three chips:
      // the bar, the box grid and the list below print these rows in this order,
      // so every category is one contiguous block in all three drawings.
      const rows = [
        { key: 'system', family: 'system', tokens: noSections ? split.system : systemShare(systemChars) },
        { key: 'mcpinstructions', family: 'system', tokens: systemShare(mcpChars) },
        { key: 'agents', family: 'system', tokens: systemShare(agentChars) },
        { key: 'sysmessages', family: 'system', tokens: systemShare(noticeChars) },
        // A session without a tool catalog keeps the measured bucket on the row
        // that owns it, so the rows still add up.
        toolChars <= 0 && split.tools > 0
          ? { key: 'systemtools', family: 'tools', tokens: split.tools }
          : { key: 'mcptools', family: 'tools', tokens: toolShare(mcpToolChars) },
        toolChars <= 0 && split.tools > 0
          ? null
          : { key: 'systemtools', family: 'tools', tokens: toolShare(otherToolChars) },
        toolCallTokens > 0
          ? { key: 'toolcalls', family: 'tools', tokens: toolCallTokens }
          : null,
        messageChars <= 0 && messagesTokens > 0
          ? { key: 'prompt', family: 'messages', tokens: messagesTokens }
          : { key: 'prompt', family: 'messages', tokens: messageShare(userChars) },
        { key: 'assistant', family: 'messages', tokens: messageShare(assistantChars) },
        { key: 'skills', family: 'messages', tokens: messageShare(skillChars) },
        { key: 'checkpoints', family: 'messages', tokens: messageShare(checkpointChars) },
        { key: 'notices', family: 'messages', tokens: messageShare(plainNoticeChars + developerChars) },
      ].filter(row => row !== null && row.tokens > 0)

      const total = rows.reduce((sum, row) => sum + row.tokens, 0)
      const lastTurn = usage.lastTurn && typeof usage.lastTurn === 'object' ? usage.lastTurn : null
      return {
        rows,
        // One row per source that survives in the prompt, for the system section.
        systemRows: sections
          .map(section => ({
            name: typeof section.name === 'string' ? section.name : '—',
            chars: isNumber(section.chars) ? section.chars : 0,
            tokens: systemShare(isNumber(section.chars) ? section.chars : 0),
          }))
          .filter(row => row.tokens > 0)
          .sort((left, right) => right.tokens - left.tokens),
        noticeTokens: systemShare(noticeChars),
        total,
        deferred: [
          { key: 'deferredTools', tokens: deferredTokens, count: Array.isArray(input.deferredTools) ? input.deferredTools.length : 0 },
          { key: 'deferredSkills', tokens: 0, count: 0 },
        ].filter(row => row.tokens > 0),
        sinceCache: lastTurn && isNumber(lastTurn.uncached) ? lastTurn.uncached : undefined,
        free: isNumber(capacity) && isNumber(input.used) ? Math.max(0, capacity - input.used) : undefined,
      }
    }

    /**
     * One bar segment per composition row, in the same order as the list below,
     * each in its own category hue: the segment, its row swatch and its label
     * always line up, so position and colour identify the same category.
     */
    /**
     * Rescale a heuristic composition to another total while keeping every
     * internal proportion. Pressure mode uses it: the total is what the harness
     * measured, and every row, prompt section and deferred figure follows that
     * total in the proportion it had in the heuristic breakdown. Since cache is
     * cost accounting, not a share of occupancy, it is left untouched.
     */
    function scaleComposition(compo, total) {
      if (compo === null || compo.total <= 0 || !isNumber(total) || total <= 0) return compo
      const factor = total / compo.total
      const rows = compo.rows.map(row => ({ ...row, tokens: row.tokens * factor }))
      // Adding the scaled parts back can leave a floating-point residual of an
      // ulp or two; give it to the biggest row so the sum is exactly the total.
      if (rows.length > 0) {
        let sum = 0
        let largest = 0
        for (let index = 0; index < rows.length; index += 1) {
          sum += rows[index].tokens
          if (rows[index].tokens > rows[largest].tokens) largest = index
        }
        rows[largest] = { ...rows[largest], tokens: rows[largest].tokens + (total - sum) }
      }
      return {
        ...compo,
        rows,
        systemRows: compo.systemRows.map(row => ({ ...row, tokens: row.tokens * factor })),
        noticeTokens: compo.noticeTokens * factor,
        deferred: compo.deferred.map(row => ({ ...row, tokens: row.tokens * factor })),
        total,
      }
    }

    /** The recut of the messages and tools figures, moved onto another base. */
    function scaleToolUsage(summary, factor) {
      if (summary === null || summary === undefined || !isNumber(factor) || factor === 1) return summary
      const scaled = value => value * factor
      return {
        ...summary,
        callTokens: scaled(summary.callTokens),
        resultTokens: scaled(summary.resultTokens),
        messagesTokens: scaled(summary.messagesTokens),
        toolTotal: scaled(summary.toolTotal),
        userTokens: scaled(summary.userTokens),
        noticeTokens: scaled(summary.noticeTokens),
        checkpointTokens: scaled(summary.checkpointTokens),
        assistantTokens: scaled(summary.assistantTokens),
        reasoningTokens: scaled(summary.reasoningTokens),
        byTool: summary.byTool.map(row => ({ ...row, tokens: scaled(row.tokens) })),
      }
    }

    /**
     * The one place the strip and the panel decide what the context figures mean.
     *
     * The preference is a measurement base. `pressure` is the harness
     * measurement: the prompt size the provider reported for the latest request,
     * adjusted by what the live surface gained or lost since that sample
     * (`contextPressure.projectedTokens`). `heuristic` is the estimate the rows
     * add up to (`contextBreakdown`, about four characters per token, reasoning
     * in the history included). The active base owns every figure printed about
     * occupancy: total, percentage, families, rows, bar and grid.
     *
     * In pressure mode, when the heuristic breakdown exists, its rows are the
     * proportions: the measured total is shared out among them with the same
     * internal proportions, so the rows add up to the measured total. The total
     * is measured; each individual row is an estimated share of it. Without a
     * breakdown the measured total is shown alone, as one Used row.
     *
     * A base without data falls back to the other one: the provider has not
     * reported pressure yet, the figure collapsed to 0, or there is no breakdown
     * to split. `fallback` says which base is standing in; the saved preference
     * is not overwritten, so the chosen base returns by itself when its data does.
     */
    function measureBase(input) {
      const pressure = input.pressure
      const capacity = isNumber(pressure && pressure.contextWindow) && pressure.contextWindow > 0
        ? pressure.contextWindow
        : undefined
      const split = readSplit(input.breakdown)
      const usage = input.usage && typeof input.usage === 'object' ? input.usage : null
      const tools = Array.isArray(input.tools) ? input.tools : null
      const deferredTools = Array.isArray(input.deferredTools) ? input.deferredTools : null
      const heuristic = composition({
        split,
        used: split === null ? undefined : split.system + split.tools + split.messages,
        capacity,
        usage,
        tools,
        deferredTools,
      })
      const heuristicReady = heuristic !== null && heuristic.total > 0 && capacity !== undefined
      const measured = isNumber(pressure && pressure.projectedTokens)
        ? pressure.projectedTokens
        : (isNumber(pressure && pressure.pressureTokens) ? pressure.pressureTokens : undefined)
      const pressureReady = isNumber(measured) && measured > 0 && capacity !== undefined
      const requested = MODES.includes(input.mode) ? input.mode : preferredMode
      let active = requested
      let fallback = null
      if (requested === 'pressure' && !pressureReady) {
        active = heuristicReady ? 'heuristic' : 'pressure'
        fallback = heuristicReady ? 'heuristic' : null
      } else if (requested === 'heuristic' && !heuristicReady) {
        active = pressureReady ? 'pressure' : 'heuristic'
        fallback = pressureReady ? 'pressure' : null
      }
      const scaledPressure = active === 'pressure' && pressureReady && heuristicReady
      const factor = scaledPressure ? measured / heuristic.total : 1
      const compo = scaledPressure ? scaleComposition(heuristic, measured) : heuristic
      const rawToolSummary = usage !== null ? toolUsageTokens(usage, split) : null
      const toolSummary = scaledPressure ? scaleToolUsage(rawToolSummary, factor) : rawToolSummary
      const baseSplit = scaledPressure
        ? { system: split.system * factor, tools: split.tools * factor, messages: split.messages * factor }
        : split
      const used = active === 'pressure'
        ? (pressureReady ? measured : undefined)
        : (heuristicReady ? heuristic.total : undefined)
      const available = isNumber(used) && used > 0 && isNumber(capacity) && capacity > 0
      const families = compo !== null && Array.isArray(compo.rows) && compo.rows.length > 0
        ? familyTotals(compo, baseSplit)
        : baseSplit
      return {
        requested,
        active,
        fallback,
        capacity,
        used,
        available,
        split,
        baseSplit,
        heuristic,
        compo,
        toolSummary,
        families,
        percent: available ? Math.min(100, Math.round(used / capacity * 100)) : 0,
        sharePercent: available ? Math.min(100, used / capacity * 100) : 0,
      }
    }

    function barSegments(percent, compo) {
      if (!compo || compo.total <= 0) return []
      return compo.rows.map(row => ({
        key: 'seg:' + row.key,
        className: 'cdp-seg cdp-dot-' + row.key,
        width: percent * row.tokens / compo.total,
      }))
    }

    /** One bar span: its share of the window, coloured by its category. */
    function segmentNode(segment) {
      return h('span', {
        key: segment.key,
        className: segment.className,
        style: { width: segment.width.toFixed(2) + '%' },
      })
    }

    /**
     * A small ⓘ note: the explanatory prose of a heading, a number or a row is
     * folded into an icon on its right instead of being printed as a paragraph.
     * Native `title` and `aria-label` carry the whole text; the icon is
     * focusable, so keyboard readers get it too.
     */
    function infoIcon(key, text, extraClass) {
      return h('span', {
        key: 'info:' + key,
        className: 'cdp-info' + (extraClass ? ' ' + extraClass : ''),
        role: 'note',
        tabIndex: 0,
        title: text,
        'aria-label': text,
      }, 'i')
    }

    /**
     * The same rows cut into boxes: the filled share of the grid distributed
     * across the composition rows by largest remainder, so the boxes keep the
     * bar's order and a row only loses its last box to another row's remainder.
     * One box is a fixed number of tokens, so the grid is the bar quantised, not
     * a second measurement.
     */
    function boxRuns(percent, compo) {
      if (!compo || compo.total <= 0) return []
      const filled = Math.max(0, Math.min(GRID_CELLS, Math.round(percent / 100 * GRID_CELLS)))
      const runs = compo.rows.map(row => {
        const exact = row.tokens / compo.total * filled
        const count = Math.floor(exact)
        return { key: row.key, count, rest: exact - count }
      })
      let assigned = runs.reduce((sum, run) => sum + run.count, 0)
      const order = runs
        .map((run, index) => ({ index, rest: run.rest }))
        .sort((left, right) => right.rest - left.rest)
      for (const item of order) {
        if (assigned >= filled) break
        runs[item.index].count += 1
        assigned += 1
      }
      // A row too small for even one box still gets one, borrowed from the
      // biggest row, so every row the bar paints is also on the grid: the bar
      // keeps the exact size and the grid carries the colour.
      for (const run of runs) {
        if (run.count > 0) continue
        const donor = runs.filter(other => other.count > 1).sort((left, right) => right.count - left.count)[0]
        if (donor === undefined) break
        donor.count -= 1
        run.count = 1
      }
      return runs.filter(run => run.count > 0)
    }

    /**
     * The prompt sections group by the prefix the harness writes: `tool:` is the
     * documentation of one tool, `mcp:` the instructions of one server, and the
     * rest name the part of the harness that wrote them. Every prefix with a
     * section gets its category, and anything unknown falls into "other", so the
     * tree can never leave a section out.
     */
    const SYSTEM_CATEGORY_MATCHERS = [
      ['tool', name => name.startsWith('tool:')],
      ['mcp', name => name.startsWith('mcp:') || name === 'mcp-resource-servers'],
      ['harness', name => name.startsWith('harness:')],
      ['deployment', name => name.startsWith('deployment:')],
      ['context', name => name.startsWith('context:')],
      ['ui', name => name.startsWith('ui:')],
      ['app', name => name.startsWith('app:')],
      ['team', name => /^(agent|subagent|custom-agent|team)(:|\b)/.test(name)],
      ['other', () => true],
    ]

    function systemCategoryOf(name) {
      for (const [key, match] of SYSTEM_CATEGORY_MATCHERS) {
        if (match(name)) return key
      }
      return 'other'
    }

    /** The element inside a category: `tool:goal` is the element `goal`. */
    function shortSectionName(name) {
      const colon = name.indexOf(':')
      return colon > 0 && colon < name.length - 1 ? name.slice(colon + 1) : name
    }

    /** Group the prompt sections by category, elements by size. */
    function systemCategories(sections) {
      const groups = new Map()
      for (const section of Array.isArray(sections) ? sections : []) {
        const key = systemCategoryOf(section.name)
        const bucket = groups.get(key) || { key, tokens: 0, elements: [] }
        bucket.tokens += section.tokens || 0
        bucket.elements.push({
          key: section.name,
          name: section.name,
          short: shortSectionName(section.name),
          tokens: section.tokens || 0,
        })
        groups.set(key, bucket)
      }
      return [...groups.values()]
        .map(group => ({
          ...group,
          elements: group.elements.sort((left, right) => right.tokens - left.tokens),
        }))
        .sort((left, right) => right.tokens - left.tokens)
    }

    function createStrip(ctx, t) {
      return function ContextDetailStrip(props) {
        const useProjection = props.useProjection
        const pressure = useProjection ? useProjection('contextPressure') : undefined
        const breakdown = useProjection ? useProjection('contextBreakdown') : undefined
        const usageProjection = useProjection ? useProjection('tokenUsage') : undefined
        // The chip refreshes itself when a turn ends, with the panel closed too.
        useTurnEndRescan(props)

        React.useSyncExternalStore(
          React.useCallback(callback => ctx.locale.subscribe(callback), []),
          () => ctx.locale.getSnapshot().revision,
        )

        // The row aligns with the composer card from CSS alone: the slot renders
        // as a flex item of the composer stack, and the card is the stack width
        // minus both side clearances, capped by the card max width. The same two
        // host variables (see .cdp-root) reproduce that box exactly, so no
        // measured DOM or resize observer is needed and nothing can drift when
        // the column, the sidebar or the width control changes size.

        // The same cached log scan the panel uses recuts the strip: Tools carries
        // the definitions plus the call arguments and results, Messages keeps
        // conversation only.
        const [logScan, setLogScan] = React.useState(() => {
          const sessionId = props.sessionId
          const cached = sessionId ? logScanCache.get(sessionId) : undefined
          return cached === undefined ? null : cached
        })
        React.useEffect(() => {
          const sessionId = props.sessionId
          if (!sessionId) return undefined
          let alive = true
          let attempts = 0
          let timer = null
          // The Remote and the session log are not always ready the moment the
          // composer mounts (a cold start, a resumed session), so a failed read
          // is retried instead of leaving the strip on the session-wide rate.
          const run = () => {
            const cached = logScanCache.get(sessionId)
            if (cached !== undefined) {
              setLogScan(cached)
              return
            }
            logScanFailed.delete(sessionId)
            ensureLogScan(ctx, sessionId)
              .then(next => {
                if (alive) setLogScan(next)
              })
              .catch(() => {
                if (!alive || attempts >= LOG_SCAN_RETRIES) return
                attempts += 1
                timer = setTimeout(run, LOG_SCAN_RETRY_MS * attempts)
              })
          }
          run()
          return () => {
            alive = false
            if (timer) clearTimeout(timer)
          }
        }, [props.sessionId])

        // The read is shared and can be dropped when the session moves on: listen
        // so this chip does not keep the numbers of the first, empty snapshot.
        React.useEffect(() => {
          const sessionId = props.sessionId
          if (!sessionId) return undefined
          let alive = true
          return onLogScan(sessionId, () => {
            ensureLogScan(ctx, sessionId)
              .then(next => {
                if (alive) setLogScan(next)
              })
              .catch(() => {})
          })
        }, [props.sessionId])

        const locale = ctx.locale.getLocale().active
        const mode = React.useSyncExternalStore(subscribeMode, modeSnapshot)
        // The same base rule the panel uses, so the strip and the panel can
        // never show different totals or different families for the same state.
        const base = measureBase({
          pressure,
          breakdown,
          mode,
          usage: logScan && logScan.usage ? logScan.usage : null,
          tools: logScan && Array.isArray(logScan.tools) ? logScan.tools : null,
          deferredTools: logScan && Array.isArray(logScan.deferredTools) ? logScan.deferredTools : null,
        })
        const capacity = base.capacity
        const used = base.used
        if (!base.available || used === undefined || capacity === undefined) return null

        const percent = base.percent
        const sharePercent = base.sharePercent
        const stripCompo = base.compo
        const rowSplit = base.families
        const segments = stripCompo !== null
          ? barSegments(sharePercent, stripCompo)
          : segmentWidths(sharePercent, base.baseSplit)
        // The three chips print the family totals the bar draws, so the strip
        // and the panel never disagree about what "system", "tools" and
        // "messages" mean. Each chip names its family, so the colour of its dot
        // is not left to guesswork: the tooltip says which rows the family is
        // made of and why it owns that base colour.
        const familySplit = familyTotals(stripCompo, rowSplit)
        const familyChips = familySplit === null
          ? null
          : ['system', 'tools', 'messages'].map(family => h('span', {
            key: 'cat-' + family,
            className: 'cdp-cat',
            title: familyTitle(t, locale, stripCompo, familySplit, family, capacity),
          },
            h('i', { className: 'cdp-fam-' + family, 'aria-hidden': true }),
            h('span', { className: 'cdp-cat-label' }, t('strip.cat.' + family)),
            h('span', { className: 'cdp-cat-val' }, compact(familySplit[family], locale))))

        // Prompt-cache hit on the composer row: the newest turn when the log has
        // been read, the whole session otherwise.
        const stripUsage = usageDetail(usageProjection)
        const stripScanUsage = logScan && logScan.usage ? logScan.usage : null
        const stripLastTurn = stripScanUsage && stripScanUsage.lastTurn ? stripScanUsage.lastTurn : null
        const sessionHit = stripUsage && stripUsage.hit !== undefined ? stripUsage.hit : undefined
        const turnHit = stripLastTurn && isNumber(stripLastTurn.hit) ? stripLastTurn.hit : undefined
        const cacheHit = turnHit !== undefined ? turnHit : sessionHit
        const cachePercent = isNumber(cacheHit) ? Math.max(0, Math.min(100, cacheHit)) : undefined
        const cacheColor = hitColor(cachePercent)
        const sessionHitColor = hitColor(sessionHit)
        const formatHit = value => (isNumber(value) ? (Math.round(value * 10) / 10) + '%' : '—')
        const cacheTitle = cachePercent === undefined
          ? undefined
          : t('strip.cache.title', { last: formatHit(turnHit), session: formatHit(sessionHit) })

        const open = () => {
          try {
            ctx.sidebarRight.openTab(TAB_KIND)
          } catch (error) {
            console.error('[context-detail] cannot open the context panel', error)
          }
        }

        const modeTitle = t('strip.mode.title.' + base.active)
        const modeChip = h('button', {
          type: 'button',
          className: 'cdp-modebtn',
          title: modeTitle,
          'aria-label': modeTitle,
          onClick: toggleMode,
        }, t('mode.' + base.active))

        const cacheChip = cachePercent === undefined
          ? null
          : h('button', {
            type: 'button',
            className: 'cdp-strip cdp-cache',
            title: cacheTitle,
            'aria-label': cacheTitle,
            onClick: open,
          },
            h('span', { className: 'cdp-cache-label' }, t('strip.cache')),
            h('span', { className: 'cdp-cache-bar', 'aria-hidden': true },
              h('span', {
                className: 'cdp-cache-fill',
                style: { width: cachePercent.toFixed(1) + '%', background: cacheColor },
              })),
            h('span', { className: 'cdp-pct', style: { color: cacheColor } }, formatHit(cachePercent)),
            turnHit !== undefined && sessionHit !== undefined
              ? h('span', {
                className: 'cdp-cache-session',
                style: sessionHitColor === undefined ? undefined : { color: sessionHitColor },
              },
                t('strip.cache.session', { value: formatHit(sessionHit) }))
              : null,
          )

        return h('div', { className: 'cdp-root' },
          h('div', { className: 'cdp-side cdp-side-left' }, cacheChip, modeChip),
          h('div', { className: 'cdp-side cdp-side-right' },
          h('button', {
            type: 'button',
            className: 'cdp-strip',
            title: t('strip.open.' + base.active),
            'aria-label': t('strip.open.' + base.active),
            onClick: open,
          },
            h('span', { className: 'cdp-title' }, t('strip.label')),
            h('span', { className: 'cdp-bar', 'aria-hidden': true },
              segments.map(segmentNode),
            ),
            h('span', { className: 'cdp-pct' }, percent + '%'),
            h('span', { className: 'cdp-fig' }, '~' + compact(used, locale) + ' / ' + compact(capacity, locale)),
            familyChips,
            h('svg', {
              className: 'cdp-chev',
              width: 10,
              height: 10,
              viewBox: '0 0 10 10',
              'aria-hidden': true,
            }, h('path', {
              d: 'M3.5 2 L6.5 5 L3.5 8',
              fill: 'none',
              stroke: 'currentColor',
              strokeWidth: 1.4,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            })),
          )),
        )
      }
    }

    function createPanel(ctx, t, remoteRef) {
      return function ContextDetailPanel(props) {
        const useProjection = props.useProjection
        const pressure = useProjection ? useProjection('contextPressure') : undefined
        const breakdown = useProjection ? useProjection('contextBreakdown') : undefined
        const usage = useProjection ? useProjection('tokenUsage') : undefined
        // The running bit drives the turn-end re-read; the panel also waits
        // for it before asking for a rescan because the history moved on.
        const running = useTurnEndRescan(props)
        const useTrajectory = props.useTrajectory
        const trajectory = useTrajectory ? useTrajectory(snapshot => snapshot) : undefined

        // The installed skill catalog, as the `/` menu reads it. Used only when
        // the prompt text is outside the loaded history.
        const sessionId = props.sessionId
        const [catalog, setCatalog] = React.useState(null)
        React.useEffect(() => {
          if (!sessionId) return undefined
          let cancelled = false
          let timer
          const controller = new AbortController()
          const attempt = (tries) => {
            const remote = remoteRef.current
              || (typeof ctx.get === 'function' ? ctx.get('remote.skills') : undefined)
              || (ctx.remote && ctx.remote.skills)
            if (!remote || typeof remote.list !== 'function') {
              if (tries > 0) timer = setTimeout(() => attempt(tries - 1), 800)
              return
            }
            Promise.resolve(remote.list({ sessionId }, controller.signal))
              .then(result => {
                if (cancelled || !result || !result.ok) return
                const list = result.value && Array.isArray(result.value.skills) ? result.value.skills : []
                setCatalog(list)
              })
              .catch(() => {})
          }
          attempt(3)
          return () => {
            cancelled = true
            controller.abort()
            if (timer) clearTimeout(timer)
          }
        }, [sessionId])

        React.useSyncExternalStore(
          React.useCallback(callback => ctx.locale.subscribe(callback), []),
          () => ctx.locale.getSnapshot().revision,
        )

        // Compactions older than the loaded window, and the split of the system
        // bucket, are read from the session log once per session.
        const [logScan, setLogScan] = React.useState(() => {
          const cached = sessionId ? logScanCache.get(sessionId) : undefined
          return cached === undefined ? null : cached
        })
        const [logState, setLogState] = React.useState('idle')
        // Bumped when a compaction finished after the cached read, which re-runs
        // the shared scan so the newest compaction gets its measured numbers.
        const [scanNonce, setScanNonce] = React.useState(0)
        // The read is shared: when the panel drops it, the strip reads again too
        // instead of keeping the numbers of the first, empty snapshot.
        React.useEffect(() => {
          if (!sessionId) return undefined
          return onLogScan(sessionId, () => setScanNonce(value => value + 1))
        }, [sessionId])
        // The growth list can hold hundreds of rows, so it mounts only after the
        // section is opened, not on every projection tick of a streaming turn.
        const [growthOpen, setGrowthOpen] = React.useState(false)
        React.useEffect(() => {
          if (!sessionId) return undefined
          let alive = true
          let attempts = 0
          let timer = null
          // Same retry as the strip: a cold start can mount the panel before the
          // session log is readable, and giving up would leave it on the window's
          // rows for the rest of the page.
          const run = () => {
            const cached = logScanCache.get(sessionId)
            if (cached !== undefined) {
              setLogScan(cached)
              setLogState('done')
              return
            }
            logScanFailed.delete(sessionId)
            setLogState('running')
            ensureLogScan(ctx, sessionId, rows => {
              if (!alive) return
              setLogScan(previous => ({
                compactions: rows,
                split: previous ? previous.split : null,
                systemText: previous ? previous.systemText : '',
                tools: previous ? previous.tools : null,
                usage: previous ? previous.usage : null,
              }))
            })
              .then(next => {
                if (!alive) return
                setLogScan(next)
                setLogState('done')
              })
              .catch(() => {
                if (!alive) return
                if (attempts >= LOG_SCAN_RETRIES) {
                  setLogState('failed')
                  return
                }
                attempts += 1
                setLogState('running')
                timer = setTimeout(run, LOG_SCAN_RETRY_MS * attempts)
              })
          }
          run()
          return () => {
            alive = false
            if (timer) clearTimeout(timer)
          }
        }, [sessionId, scanNonce])

        // A compaction that finished after the cached read is only in the
        // loaded window, so read the log again and fill in its measured size.
        // A few retries cover the moment between the summary event and the
        // request settling; the guard stops after that instead of looping.
        const refreshRequests = trajectory && Array.isArray(trajectory.requests) ? trajectory.requests : []
        const refreshMissing = logScan ? missingCompactionSeq(refreshRequests, logScan.compactions) : undefined
        const refreshRef = React.useRef({ key: null, attempts: 0 })
        React.useEffect(() => {
          if (!sessionId || !isNumber(refreshMissing)) {
            refreshRef.current = { key: null, attempts: 0 }
            return undefined
          }
          const key = String(refreshMissing)
          if (refreshRef.current.key !== key) refreshRef.current = { key, attempts: 0 }
          if (logState === 'running' || logState === 'failed') return undefined
          if (refreshRef.current.attempts >= 5) return undefined
          const delay = refreshRef.current.attempts === 0 ? 0 : 4000
          const timer = setTimeout(() => {
            refreshRef.current.attempts += 1
            logScanCache.delete(sessionId)
            logScanFailed.delete(sessionId)
            setScanNonce(value => value + 1)
          }, delay)
          return () => clearTimeout(timer)
        }, [sessionId, refreshMissing, logState])

        // The system prompt text outlives the loaded window, so it is kept for
        // the session: an unreadable log still shows the last saved copy.
        const windowRequests = trajectory && Array.isArray(trajectory.requests) ? trajectory.requests : []
        const systemResolved = resolveSystemText(latestPrompt(windowRequests), trajectory, logScan, sessionId, logState)
        const systemText = systemResolved.text
        React.useEffect(() => {
          if (!sessionId || systemText.length === 0 || systemResolved.source === 'saved') return
          saveSystemText(sessionId, systemText, systemResolved.seq)
        }, [sessionId, systemText, systemResolved.source, systemResolved.seq])

        // The headline draws the window one of two ways: the bar keeps the exact
        // proportions of the rows, the box grid counts boxes of a fixed number of
        // tokens. The control that switches them sits above both, and the bar is
        // the default so the tab reads the way it did before the control existed;
        // the choice is remembered for the next time the tab opens.
        const [view, setView] = React.useState(readView)
        const chooseView = next => {
          setView(next)
          saveView(next)
        }

        const locale = ctx.locale.getLocale().active
        const mode = React.useSyncExternalStore(subscribeMode, modeSnapshot)
        try {
        const requests = trajectory && Array.isArray(trajectory.requests) ? trajectory.requests : []
        const prompt = latestPrompt(requests)

        // A session that was read before its first turn caches a snapshot with no
        // usage sample, no tool calls and no message text, and none of that ever
        // changes on its own. When the history moves past the turn that read
        // measured, drop it once per turn so the per-turn cache hit, the tool rows
        // and the messages split fill in by themselves. A turn still running is
        // left alone: its samples are partial and would cache a rate the turn has
        // already moved past; useTurnEndRescan reads the finished turn instead.
        const newestKnownTurn = newestTurn(requests)
        const rescanRef = React.useRef({ turn: undefined })
        React.useEffect(() => {
          if (!sessionId || newestKnownTurn === undefined) return undefined
          if (running === true) return undefined
          if (logScan === null || logState === 'running') return undefined
          if (scannedTurn(logScan) === newestKnownTurn) return undefined
          if (rescanRef.current.turn === newestKnownTurn) return undefined
          const timer = setTimeout(() => {
            rescanRef.current = { turn: newestKnownTurn }
            invalidateLogScan(sessionId)
          }, 1200)
          return () => clearTimeout(timer)
        }, [sessionId, newestKnownTurn, logScan, logState, running])
        // The loaded window usually holds the newest request prompt, but after a
        // compaction (or a reload of a long session) it no longer does. The log
        // scan keeps the newest request header, which is the same catalog.
        const promptTools = prompt && Array.isArray(prompt.tools) && prompt.tools.length > 0
          ? prompt.tools
          : (logScan && Array.isArray(logScan.tools) ? logScan.tools : null)
        // A deferred tool is not in the prompt, so it takes no share of the
        // definitions and is not a row in the tree: the deferred figure owns it.
        const activeTools = Array.isArray(promptTools)
          ? promptTools.filter(tool => !(tool && tool.deferLoading === true))
          : null
        // The single base rule (see measureBase): the same one the strip uses.
        // It runs after promptTools so in pressure mode the tool catalog also
        // serves the measured total instead of the heuristic one.
        const base = measureBase({
          pressure,
          breakdown,
          mode,
          usage: logScan && logScan.usage ? logScan.usage : null,
          tools: promptTools,
          deferredTools: logScan && Array.isArray(logScan.deferredTools) ? logScan.deferredTools : null,
        })
        const capacity = base.capacity
        const split = base.baseSplit
        const used = base.used
        const available = base.available
        const percent = base.percent
        const sharePercent = base.sharePercent
        // The measured messages bucket carries the tool calls and their results,
        // so re-cut it from the session log: Tools keeps the catalog and adds the
        // call arguments and result content, and Messages keeps conversation only.
        // In pressure mode both figures follow the measured total (base.toolSummary
        // is already rescaled), so the rows below still add up to the headline.
        const toolUsage = logScan && logScan.usage ? logScan.usage : null
        const toolSummary = base.toolSummary
        const rowSplit = base.families
        const toolGroups = split ? groupTools(activeTools, split.tools) : null
        const compactions = mergeCompactions(compactionRows(requests), logScan ? logScan.compactions : null)
        const logCompactionCount = compactions.reduce((sum, row) => (row.fromLog ? sum + 1 : sum), 0)
        const sysSplit = logScan ? logScan.split : null
        const sysChars = sysSplit ? sysSplit.mainChars + sysSplit.noticeChars : 0
        const mainSystemTokens = split && sysChars > 0
          ? split.system * (sysSplit.mainChars / sysChars)
          : (split ? split.system : undefined)
        const noticeSystemTokens = split && sysSplit && sysChars > 0
          ? Math.max(0, split.system - mainSystemTokens)
          : undefined

        // The breakdown in the active base: in heuristic mode the measured
        // buckets cut into every source the log can attribute; in pressure mode
        // the same composition with every figure serving the measured total.
        const compo = base.compo
        const fallbackRows = rowSplit
          ? [
            { key: 'system', family: 'system', tokens: rowSplit.system, label: t('strip.cat.system') },
            { key: 'tools', family: 'tools', tokens: rowSplit.tools, label: t('strip.cat.tools') },
            { key: 'messages', family: 'messages', tokens: rowSplit.messages, label: t('strip.cat.messages') },
          ]
          : (available ? [{ key: 'used', family: 'system', tokens: used, label: t('break.used') }] : [])
        const breakRows = (compo === null || compo.rows.length === 0 ? fallbackRows : compo.rows)
          .map(row => ({
            key: row.key,
            family: row.family,
            tokens: row.tokens,
            label: row.label !== undefined ? row.label : t('break.' + row.key),
            title: row.title !== undefined ? row.title : t('break.' + row.key + '.title'),
          }))
        const accountingRows = [
          compo !== null && compo.sinceCache !== undefined
            ? { key: 'sinceCache', tokens: compo.sinceCache, label: t('break.sinceCache'), title: t('break.sinceCache.title') }
            : null,
          available
            ? {
              key: 'free',
              tokens: Math.max(0, capacity - used),
              label: t('break.free'),
              title: t('break.free.title'),
            }
            : null,
        ].filter(Boolean)
        const deferredRows = compo === null
          ? []
          : compo.deferred.map(row => ({
            key: row.key,
            tokens: row.tokens,
            count: row.count,
            label: t('break.' + row.key),
            title: t('break.' + row.key + '.title'),
          }))
        // Section headers print the same family totals the rows list, so a
        // section can never claim a figure its own rows do not add up to.
        const familyTokens = family => (compo === null
          ? undefined
          : compo.rows
            .filter(row => row.family === family)
            .reduce((sum, row) => sum + row.tokens, 0))

        const breakRowNode = row => [
          h('span', { key: row.key + '-label', className: 'cdp-row-label' },
            h('i', { className: 'cdp-swatch cdp-dot-' + row.key, 'aria-hidden': true }),
            row.label, row.title ? infoIcon(row.key, row.title) : null),
          h('span', { key: row.key + '-value', className: 'cdp-row-val' }, '~' + compact(row.tokens, locale)),
          h('span', { key: row.key + '-pct', className: 'cdp-row-pct' }, share(row.tokens, capacity)),
        ]
        const accountingNode = row => [
          h('span', { key: row.key + '-label', className: 'cdp-row-label' },
            h('i', {
              className: row.key === 'free' ? 'cdp-swatch cdp-swatch-free' : 'cdp-swatch cdp-swatch-neutral',
              'aria-hidden': true,
            }),
            row.label, row.title ? infoIcon(row.key, row.title) : null),
          h('span', { key: row.key + '-value', className: 'cdp-row-val' }, '~' + compact(row.tokens, locale)),
          h('span', { key: row.key + '-pct', className: 'cdp-row-pct' }, share(row.tokens, capacity)),
        ]
        const deferredNode = row => [
          h('span', { key: row.key + '-label', className: 'cdp-row-label cdp-muted' },
            h('i', { className: 'cdp-swatch cdp-swatch-free', 'aria-hidden': true }),
            row.label + (row.count > 0 ? ' (' + row.count + ')' : ''), row.title ? infoIcon(row.key, row.title) : null),
          h('span', { key: row.key + '-value', className: 'cdp-row-val cdp-muted' }, '~' + compact(row.tokens, locale)),
          h('span', { key: row.key + '-pct', className: 'cdp-row-pct' }, share(row.tokens, capacity)),
        ]
        // The breakdown groups its segments by category: one collapsible group
        // per family, open by default, with the rows that belong to it. The
        // group header prints the same total the bar draws for that block.
        const familyGroups = compo === null
          ? null
          : FAMILIES.map(family => {
            const rows = breakRows.filter(row => row.family === family)
            if (rows.length === 0) return null
            const tokens = rows.reduce((sum, row) => sum + row.tokens, 0)
            return h('details', {
              key: 'group:' + family,
              className: 'cdp-group',
              open: true,
            },
              h('summary', { className: 'cdp-group-summary' },
                h('span', { className: 'cdp-group-title' },
                  h('i', { className: 'cdp-fam-' + family, 'aria-hidden': true }),
                  t('strip.cat.' + family)),
                h('span', { className: 'cdp-group-val' }, '~' + compact(tokens, locale)),
                h('span', { className: 'cdp-group-pct' }, share(tokens, capacity))),
              h('div', { className: 'cdp-rows' }, rows.flatMap(breakRowNode)))
          }).filter(Boolean)
        const breakBlock = h('div', { className: 'cdp-break' },
          familyGroups === null
            ? h('div', { key: 'flat', className: 'cdp-rows' }, breakRows.flatMap(breakRowNode))
            : familyGroups,
          accountingRows.length > 0
            ? h('div', { key: 'accounting', className: 'cdp-rows cdp-rows-split' },
              accountingRows.flatMap(accountingNode))
            : null,
          deferredRows.length > 0
            ? h('div', { key: 'deferred', className: 'cdp-rows cdp-rows-split' },
              [h('span', { key: 'break-deferred-title', className: 'cdp-break-group' }, t('break.deferred.title'))]
                .concat(deferredRows.flatMap(deferredNode)))
            : null)
        const hasBreak = breakRows.length > 0 || accountingRows.length > 0 || deferredRows.length > 0

        const usageInfo = usageDetail(usage)
        // The skill catalog can live in the loaded window prompt or in the
        // prompt text folded from the effective log system messages; parse
        // either one. The installed catalog is only the last fallback.
        const parsedSkills = systemText.length > 0 ? parseSkills(systemText) : null
        const catalogSkills = parsedSkills === null && Array.isArray(catalog) && catalog.length > 0
          ? {
            fromCatalog: true,
            chars: 0,
            entries: catalog
              .map(entry => ({
                name: String((entry && entry.name) || ''),
                size: (String((entry && entry.name) || '') + ': ' + String((entry && entry.description) || '')).length,
              }))
              .filter(entry => entry.name.length > 0),
          }
          : null
        const skills = parsedSkills || catalogSkills
        // The skill catalog is a harness user message, so its size is the
        // Messages row of the breakdown. The Tools section repeats that row for
        // reference; it must print the same number, not a second estimate.
        const skillsRow = compo === null ? undefined : compo.rows.find(row => row.key === 'skills')
        const skillsTokens = skillsRow !== undefined ? skillsRow.tokens : undefined

        // The panel draws the same rows the list below prints: one segment per
        // composition row, in list order, in that row's colour.
        const segments = compo !== null
          ? barSegments(sharePercent, compo)
          : segmentWidths(sharePercent, rowSplit)

        // The two drawings of the same composition. The bar keeps the exact
        // proportions of the rows; the box grid cuts the same rows into boxes of
        // a fixed number of tokens, each box in its row's colour, so the grid and
        // the bar never disagree about what a colour means.
        const familySplit = familyTotals(compo, rowSplit)
        const gridPercent = sharePercent
        const gridRuns = compo !== null
          ? boxRuns(gridPercent, compo)
          : (() => {
            const counts = cellCounts(gridPercent, familySplit)
            return FAMILIES.map((family, index) => ({ key: family, count: counts[index], family }))
          })().filter(run => run.count > 0)
        const gridCells = []
        for (const run of gridRuns) {
          for (let index = 0; index < run.count; index += 1) {
            gridCells.push(h('span', {
              key: run.key + ':' + index,
              className: run.family ? 'cdp-cell cdp-fam-' + run.family : 'cdp-cell cdp-cell-' + run.key,
            }))
          }
        }
        for (let index = gridCells.length; index < GRID_CELLS; index += 1) {
          gridCells.push(h('span', { key: 'empty:' + index, className: 'cdp-cell' }))
        }

        // The three categories keep an identity colour of their own — the colour
        // of their first row — and this bar is the window cut in three, the same
        // split as the strip chips and the group headers below.
        const familyWidth = family => (isNumber(capacity) && familySplit !== null
          ? Math.max(0, Math.min(100, familySplit[family] / capacity * 100))
          : 0)
        const familyBar = familySplit === null
          ? null
          : h('div', { key: 'families', className: 'cdp-fambar', 'aria-hidden': true },
            FAMILIES.map(family => h('span', {
              key: 'band:' + family,
              className: 'cdp-band cdp-fam-' + family,
              style: { width: familyWidth(family).toFixed(2) + '%' },
            })))
        // The legend is the same in both drawings: the three categories, their
        // colour and their share of the window.
        const familyLegend = familySplit === null
          ? null
          : h('div', { key: 'legend', className: 'cdp-legend' },
            FAMILIES.map(family => h('span', {
              key: 'legend:' + family,
              className: 'cdp-legend-item',
              title: familyTitle(t, locale, compo, familySplit, family, capacity),
            },
              h('i', { className: 'cdp-fam-' + family, 'aria-hidden': true }),
              h('span', { className: 'cdp-legend-name' }, t('strip.cat.' + family)),
              h('span', { className: 'cdp-legend-pct' }, share(familySplit[family], capacity)),
              infoIcon('legend:' + family, familyTitle(t, locale, compo, familySplit, family, capacity)))))

        // The bar keeps its one-line note in the ⓘ beside the view control.
        // The box grid prints no token-per-box message: the drawing is the
        // same composition quantised, and the size of a box is not advertised.
        const viewNote = view === 'bar' ? t('view.bar.note') : null
        const viewHead = h('div', { className: 'cdp-viewhead' },
          h('div', { className: 'cdp-switch', role: 'group', 'aria-label': t('view.group') },
            h('button', {
              type: 'button',
              className: 'cdp-switch-btn',
              'aria-pressed': view === 'grid',
              title: t('view.grid.title'),
              onClick: () => chooseView('grid'),
            }, t('view.grid')),
            h('button', {
              type: 'button',
              className: 'cdp-switch-btn',
              'aria-pressed': view === 'bar',
              title: t('view.bar.title'),
              onClick: () => chooseView('bar'),
            }, t('view.bar')),
          ),
          // The caption of the drawing is informational too: it lives in the
          // ⓘ beside the view control (how many tokens one box is worth, or
          // that there is one segment per breakdown row), not as a loose line.
          viewNote === null ? null : infoIcon('view', viewNote),
          familyBar,
        )
        const viewBody = view === 'grid'
          ? (available ? h('div', { key: 'grid', className: 'cdp-grid', 'aria-hidden': true }, gridCells) : null)
          : h('div', { key: 'bar', className: 'cdp-tab-bar', 'aria-hidden': true },
            segments.map(segmentNode))

        const skillTotalSize = skills ? skills.entries.reduce((sum, entry) => sum + entry.size, 0) : 0

        // The tool hierarchy. Every tool of the request keeps two numbers: the
        // share of the measured definition bucket it takes, and what its own
        // calls add on top (arguments plus result content). Server rows and the
        // two group rows just add their leaves up, so the same pair of numbers
        // can be read at every level and nothing is listed twice.
        const toolExtra = new Map()
        if (toolSummary !== null) {
          for (const row of toolSummary.byTool) toolExtra.set(row.name, row)
        }
        const toolLeaves = []
        if (split && Array.isArray(activeTools) && activeTools.length > 0) {
          let catalogSize = 0
          const sized = []
          for (const tool of activeTools) {
            const name = tool && typeof tool.name === 'string' ? tool.name : ''
            if (!name) continue
            const size = safeStringify(tool).length
            catalogSize += size
            sized.push({ name, size })
          }
          for (const entry of sized) {
            const extra = toolExtra.get(entry.name)
            toolLeaves.push({
              name: entry.name,
              defs: catalogSize > 0 ? split.tools * entry.size / catalogSize : 0,
              extra: extra ? extra.tokens : 0,
              calls: extra ? extra.calls : 0,
              results: extra ? extra.results : 0,
            })
          }
        }
        // A tool the session called but the catalog no longer carries still
        // counts: it is listed without a definition share instead of dropped.
        const catalogNames = new Set(toolLeaves.map(tool => tool.name))
        for (const extra of toolExtra.values()) {
          if (catalogNames.has(extra.name)) continue
          toolLeaves.push({ name: extra.name, defs: undefined, extra: extra.tokens, calls: extra.calls, results: extra.results })
        }
        const leafTotal = leaf => (leaf.defs || 0) + leaf.extra
        const byLeafTotal = (left, right) => leafTotal(right) - leafTotal(left)
        const mcpServers = []
        const serverIndex = new Map()
        const pluginLeaves = []
        for (const leaf of toolLeaves) {
          const match = /^mcp__(.+?)__(.+)$/.exec(leaf.name)
          if (!match) {
            pluginLeaves.push(leaf)
            continue
          }
          const server = match[1]
          let bucket = serverIndex.get(server)
          if (!bucket) {
            bucket = { server, leaves: [], defs: 0, extra: 0 }
            serverIndex.set(server, bucket)
            mcpServers.push(bucket)
          }
          bucket.leaves.push({ ...leaf, short: match[2] })
          bucket.defs += leaf.defs || 0
          bucket.extra += leaf.extra
        }
        for (const bucket of mcpServers) bucket.leaves.sort(byLeafTotal)
        mcpServers.sort((left, right) => (right.defs + right.extra) - (left.defs + left.extra))
        pluginLeaves.sort(byLeafTotal)
        const mcpDefs = mcpServers.reduce((sum, bucket) => sum + bucket.defs, 0)
        const mcpExtra = mcpServers.reduce((sum, bucket) => sum + bucket.extra, 0)
        const pluginDefs = pluginLeaves.reduce((sum, leaf) => sum + (leaf.defs || 0), 0)
        const pluginExtra = pluginLeaves.reduce((sum, leaf) => sum + leaf.extra, 0)
        const hasToolTree = mcpServers.length > 0 || pluginLeaves.length > 0

        const toolRowCell = (key, className, value) => h('li', { key, className }, value)
        const toolLeafRow = leaf => [
          h('li', { key: 'tool:' + leaf.name, className: 'cdp-toolrow', title: leaf.name },
            h('span', { className: 'cdp-mono' }, leaf.short || leaf.name),
            leaf.calls > 0 ? ' · ' + t('tools.calls.count', { count: leaf.calls }) : '',
            leaf.results > 0 ? ' · ' + t('tools.results.count', { count: leaf.results }) : ''),
          toolRowCell('tool:' + leaf.name + '-defs', 'cdp-tool-defs',
            leaf.defs === undefined ? '—' : '~' + compact(leaf.defs, locale)),
          toolRowCell('tool:' + leaf.name + '-total', 'cdp-tool-total', '~' + compact(leafTotal(leaf), locale)),
          toolRowCell('tool:' + leaf.name + '-pct', 'cdp-tool-pct', share(leafTotal(leaf), capacity)),
        ]

        /** A group or server row: label, definitions, definitions + calls, share. */
        const toolTreeRow = (key, label, defs, extra, title) => h('summary', {
          key,
          className: 'cdp-summary cdp-summary-cols4',
        },
          h('span', { className: 'cdp-summary-text' }, label, title ? infoIcon(key + ':info', title) : null),
          h('span', { className: 'cdp-summary-val' }, '~' + compact(defs, locale)),
          h('span', { className: 'cdp-tool-total' }, '~' + compact(defs + extra, locale)),
          h('span', { className: 'cdp-summary-pct' }, share(defs + extra, capacity)),
        )

        const toolHead = hasToolTree
          ? h('div', { key: 'head', className: 'cdp-toolhead' },
            h('span', { key: 'label' }, ''),
            h('span', { key: 'defs', className: 'cdp-th-info' }, t('tools.column.defs'), infoIcon('defs', t('tools.title.definitions'))),
            h('span', { key: 'total', className: 'cdp-th-info' }, t('tools.column.total'), infoIcon('total', t('tools.column.total.hint'))),
            h('span', { key: 'pct' }, t('tools.column.pct')),
          )
          : null

        const toolTree = []
        if (mcpServers.length > 0) {
          toolTree.push(h('details', { key: 'mcp', className: 'cdp-details' },
            toolTreeRow('mcp-summary', t('tools.mcp') + ' (' + mcpServers.length + ')', mcpDefs, mcpExtra, t('tools.mcp.hint')),
            h('div', { key: 'mcp-body' }, mcpServers.map(bucket => h('details', {
              key: 'server:' + bucket.server,
              className: 'cdp-details cdp-tool-nest',
            },
              toolTreeRow(
                'server-summary:' + bucket.server,
                t('tools.server', { name: bucket.server, count: bucket.leaves.length }),
                bucket.defs,
                bucket.extra,
                t('tools.server.title', { name: bucket.server, count: bucket.leaves.length }),
              ),
              h('ul', { key: 'server-list', className: 'cdp-toolrows cdp-toolrows-nested' }, bucket.leaves.map(toolLeafRow)),
            ))),
          ))
        }
        if (pluginLeaves.length > 0) {
          toolTree.push(h('details', { key: 'plugins', className: 'cdp-details' },
            toolTreeRow('plugins-summary', t('tools.plugins') + ' (' + pluginLeaves.length + ')', pluginDefs, pluginExtra, t('tools.plugins.hint')),
            h('ul', { key: 'plugins-list', className: 'cdp-toolrows' },
              pluginLeaves.slice(0, 40).map(toolLeafRow).concat(
                pluginLeaves.length > 40
                  ? [[
                    h('li', { key: 'plugins-more', className: 'cdp-toolrow' },
                      t('tools.more', { count: pluginLeaves.length - 40 })),
                    h('li', { key: 'plugins-more-defs', className: 'cdp-tool-defs' }, ''),
                    h('li', { key: 'plugins-more-total', className: 'cdp-tool-total' }, ''),
                    h('li', { key: 'plugins-more-pct', className: 'cdp-tool-pct' }, ''),
                  ]]
                  : [],
              )),
          ))
        }

        const toolNumericRow = (key, label, detail, tokens, swatch, title) => [
          h('span', { key: key + '-label', className: 'cdp-row-label' },
            h('i', { className: 'cdp-swatch ' + swatch, 'aria-hidden': true }),
            detail === undefined ? label : label + ' · ' + detail,
            title ? infoIcon(key, title) : null),
          h('span', { key: key + '-value', className: 'cdp-row-val' }, '~' + compact(tokens, locale)),
          h('span', { key: key + '-pct', className: 'cdp-row-pct' }, share(tokens, capacity)),
        ]

        // Every numeric row shares one grid. The first two repeat the definition
        // rows of the tools family with the same names and numbers the breakdown
        // prints; the last two split the tool-call row the tree explains into the
        // arguments it sent and the results it brought back.
        const rowByKey = key => breakRows.find(row => row.key === key)
        const callRow = rowByKey('toolcalls')
        const callBase = toolSummary !== null ? toolSummary.callTokens + toolSummary.resultTokens : 0
        const callPart = callBase > 0 ? toolSummary.callTokens / callBase : 0
        const callTokens = callRow !== undefined
          ? callRow.tokens * callPart
          : (toolSummary !== null ? toolSummary.callTokens : 0)
        const resultTokens = callRow !== undefined
          ? Math.max(0, callRow.tokens - callTokens)
          : (toolSummary !== null ? toolSummary.resultTokens : 0)
        const toolNumericRows = []
        for (const key of ['mcptools', 'systemtools']) {
          const row = rowByKey(key)
          if (row === undefined) continue
          toolNumericRows.push(toolNumericRow(
            key,
            t('break.' + key),
            undefined,
            row.tokens,
            'cdp-dot-' + key,
            t('break.' + key + '.title'),
          ))
        }
        if (toolSummary !== null && callRow !== undefined) {
          toolNumericRows.push(
            toolNumericRow(
              'calls',
              t('tools.calls'),
              undefined,
              callTokens,
              'cdp-dot-toolcalls',
              t('tools.title.calls'),
            ),
            toolNumericRow(
              'results',
              t('tools.results'),
              undefined,
              resultTokens,
              'cdp-dot-toolcalls',
              t('tools.title.results'),
            ),
          )
        }

        /**
         * One collapsible section below the Context window header; closed by
         * default. `onOpen` lets a heavy body mount on the first expansion, and
         * `info` is the explanatory prose of the section: it is not printed as
         * a paragraph but folded into the ⓘ icon beside the section title.
         */
        const foldSection = (key, title, meta, content, onOpen, info) => h('details', {
          key,
          className: 'cdp-section',
          ...(onOpen === undefined ? {} : {
            onToggle: event => {
              if (event && event.currentTarget && event.currentTarget.open) onOpen()
            },
          }),
        },
          h('summary', { className: 'cdp-section-summary' },
            h('span', { className: 'cdp-section-title' }, title, info ? infoIcon(key, info) : null),
            meta === undefined || meta === null ? null : h('span', { className: 'cdp-section-meta' }, meta),
          ),
          h('div', { className: 'cdp-section-body' }, content),
        )

        const toolSection = foldSection('tools', t('section.tools'),
          '~' + compact(familyTokens('tools') !== undefined ? familyTokens('tools') : (rowSplit ? rowSplit.tools : 0), locale),
          [
          toolNumericRows.length > 0
            ? h('div', { key: 'rows', className: 'cdp-rows cdp-rows-tight' }, toolNumericRows)
            : null,
          toolGroups === null && !hasToolTree
            ? h('p', { key: 'none', className: 'cdp-empty' }, t('section.tools.none'))
            : [
              toolHead,
              toolTree,
            ],
          toolSummary === null && logState === 'failed'
            ? h('p', { key: 'scan', className: 'cdp-hint' }, t('tools.scan.unavailable'))
            : null,
          h('details', { key: 'skills', className: 'cdp-details' },
            h('summary', { className: 'cdp-summary cdp-summary-cols4' },
              h('span', { className: 'cdp-summary-text' },
                t('tools.skills') + (skills ? ' (' + skills.entries.length + ')' : ''),
                h('span', { className: 'cdp-muted' }, ' · ' + t('tools.skills.scope')),
                infoIcon('skills', t('tools.skills.title') + (skills && skills.fromCatalog ? ' ' + t('tools.skills.catalog') : ''))),
              // A skill is not a tool: it has no definition in the tools bucket,
              // so the defs cell stays empty on purpose and the size it takes
              // inside the system prompt prints in the total column, aligned with
              // the group rows above it.
              h('span', { className: 'cdp-tool-defs' }, ''),
              h('span', { className: 'cdp-tool-total' },
                skillsTokens !== undefined ? '~' + compact(skillsTokens, locale) : '—'),
              h('span', { className: 'cdp-summary-pct' },
                skillsTokens !== undefined ? share(skillsTokens, capacity) : ''),
            ),
            skills
              ? [
                // Same four-column grid as the rows above: the name, an empty
                // defs cell (a skill has no tool definition) and the size it
                // takes inside the system prompt, under the total column.
                h('ul', { key: 'skills-list', className: 'cdp-toolrows' },
                skills.entries.slice(0, 40).map(entry => {
                  const tokens = skillsTokens !== undefined && skillTotalSize > 0
                    ? skillsTokens * entry.size / skillTotalSize
                    : undefined
                  return [
                    h('li', { key: 'skill:' + entry.name, className: 'cdp-toolrow cdp-skill-row' },
                      h('span', { className: 'cdp-mono' }, entry.name)),
                    h('li', { key: 'skill:' + entry.name + '-defs', className: 'cdp-tool-defs' }, ''),
                    h('li', { key: 'skill:' + entry.name + '-total', className: 'cdp-tool-total' },
                      tokens !== undefined ? '~' + compact(tokens, locale) : ''),
                    h('li', { key: 'skill:' + entry.name + '-pct', className: 'cdp-tool-pct' },
                      share(tokens, capacity)),
                  ]
                }).concat(
                  skills.entries.length > 40
                    ? [[
                      h('li', { key: 'skills-more', className: 'cdp-toolrow cdp-skill-row' },
                        t('tools.more', { count: skills.entries.length - 40 })),
                      h('li', { key: 'skills-more-defs', className: 'cdp-tool-defs' }, ''),
                      h('li', { key: 'skills-more-total', className: 'cdp-tool-total' }, ''),
                      h('li', { key: 'skills-more-pct', className: 'cdp-tool-pct' }, ''),
                    ]]
                    : [],
                ),
              ),
              ]
              : h('p', { className: 'cdp-empty' }, t('tools.skills.none')),
          ),
          ], undefined, t('section.tools.hint'))

        // The fallback for a session whose log could not be read: the measured
        // messages bucket re-cut by the text the window still holds. The rows
        // keep the documented kinds, but they cannot be split per category.
        const messageSplitRows = toolSummary === null
          ? []
          : [
            { key: 'user', label: t('messages.prompt'), title: t('messages.prompt.title'), tokens: toolSummary.userTokens, swatch: 'cdp-swatch-neutral' },
            { key: 'assistant', label: t('messages.assistant'), tokens: toolSummary.assistantTokens, swatch: 'cdp-swatch-neutral' },
            { key: 'reasoning', label: t('messages.reasoning'), tokens: toolSummary.reasoningTokens, swatch: 'cdp-swatch-neutral' },
            { key: 'notice', label: t('messages.notices'), title: t('messages.notices.title'), tokens: toolSummary.noticeTokens, swatch: 'cdp-swatch-neutral' },
            { key: 'checkpoint', label: t('messages.checkpoints'), title: t('messages.checkpoints.title'), tokens: toolSummary.checkpointTokens, swatch: 'cdp-swatch-neutral' },
          ].filter(row => row.tokens > 0)

        // The messages section repeats every row of the family with the same
        // names and the same numbers the breakdown prints. Messages has no
        // second level to group: the kind of message is already the finest
        // attribution the log supports, the family grouping is printed above,
        // and inventing a category over it would only repeat that split. So the
        // section stays flat, one row and one percentage per kind — and the
        // skill row, whose detail lives in Tools, says so on its own row.
        const messageFamilyRows = compo === null
          ? []
          : compo.rows
            .filter(row => row.family === 'messages')
            .map(row => ({
              key: row.key,
              label: t('break.' + row.key),
              title: t('break.' + row.key + '.title'),
              tokens: row.tokens,
              detailedInTools: row.key === 'skills',
            }))
        const messageRows = messageFamilyRows.length > 0 ? messageFamilyRows : messageSplitRows
        const messageSubNote = toolSummary !== null && toolSummary.reasoningTokens > 0
          ? t('messages.reasoning.note', { value: '~' + compact(toolSummary.reasoningTokens, locale) })
          : null

        const messagesSection = messageRows.length === 0
          ? null
          : foldSection('messages', t('section.messages'),
            '~' + compact(familyTokens('messages') !== undefined ? familyTokens('messages') : (rowSplit ? rowSplit.messages : 0), locale),
            [
              h('div', { key: 'rows', className: 'cdp-rows cdp-rows-tight' },
                messageRows.map(row => [
                  h('span', { key: row.key + '-label', className: 'cdp-row-label' },
                    h('i', {
                      className: 'cdp-swatch ' + (row.swatch !== undefined ? row.swatch : 'cdp-dot-' + row.key),
                      'aria-hidden': true,
                    }),
                    row.label,
                    row.detailedInTools
                      ? h('span', { key: row.key + '-where', className: 'cdp-muted' }, ' · ' + t('messages.inTools'))
                      : null,
                    row.title ? infoIcon(row.key, row.title) : null),
                  h('span', { key: row.key + '-value', className: 'cdp-row-val' },
                    '~' + compact(row.tokens, locale)),
                  h('span', { key: row.key + '-pct', className: 'cdp-row-pct' },
                    share(row.tokens, capacity)),
                ])),
            ], undefined, t('messages.hint') + (messageSubNote === null ? '' : '\n\n' + messageSubNote))

        const noticeRows = []
        if (sysSplit) {
          const byLabel = new Map()
          for (const block of sysSplit.blocks) {
            const label = block.label || '—'
            const existing = byLabel.get(label)
            if (existing) {
              existing.count += 1
              existing.chars += block.chars
            } else {
              byLabel.set(label, { key: 'notice:' + label, label, count: 1, chars: block.chars })
            }
          }
          for (const group of byLabel.values()) {
            noticeRows.push({
              key: group.key,
              label: group.label,
              count: group.count,
              tokens: noticeSystemTokens !== undefined && sysSplit.noticeChars > 0
                ? noticeSystemTokens * group.chars / sysSplit.noticeChars
                : undefined,
            })
          }
          noticeRows.sort((left, right) => (right.tokens || 0) - (left.tokens || 0))
        }

        // The prompt sections grouped by the category their prefix names: tool,
        // mcp, harness, deployment, context, ui, app, team and a catch-all, so
        // every section lands under the part that wrote it and none is dropped.
        // The categories are the same tree shape the tools section uses.
        const systemGroups = compo === null ? [] : systemCategories(compo.systemRows)
        const systemCategoryTokens = systemGroups.reduce((sum, group) => sum + group.tokens, 0)
        const systemCategoryNode = group => h('details', {
          key: 'syscat:' + group.key,
          className: 'cdp-details cdp-syscat',
        },
          h('summary', {
            className: 'cdp-summary cdp-summary-cols',
          },
            h('span', { className: 'cdp-summary-text' },
              t('system.cat.' + group.key) + ' (' + group.elements.length + ')',
              infoIcon('syscat:' + group.key, t('system.cat.' + group.key + '.hint'))),
            h('span', { className: 'cdp-summary-val' }, '~' + compact(group.tokens, locale)),
            h('span', { className: 'cdp-summary-pct' }, share(group.tokens, capacity))),
          h('ul', { className: 'cdp-list' }, group.elements.flatMap(element => [
            h('li', { key: 'el:' + element.key, className: 'cdp-item', title: element.name },
              h('span', { className: 'cdp-mono' }, element.short)),
            h('li', { key: 'el:' + element.key + '-value', className: 'cdp-item-val' },
              '~' + compact(element.tokens, locale)),
            h('li', { key: 'el:' + element.key + '-pct', className: 'cdp-item-pct' },
              share(element.tokens, capacity)),
          ])))

        // The System section header prints the same System family total the
        // breakdown group and the strip chip print. Its categories are a second
        // cut of that family — they include MCP instructions and Agents, which
        // have their own breakdown rows — so the categories need not add up to it.
        // The system notices have their own section below.
        const systemFamilyTokens = familyTokens('system') !== undefined
          ? familyTokens('system')
          : (split ? split.system : systemCategoryTokens)
        const systemSection = foldSection('system', t('section.system'),
          '~' + compact(systemFamilyTokens, locale) + ' · ' + share(systemFamilyTokens, capacity),
          [
            systemGroups.length > 0
              ? [
                h('div', { key: 'cats', className: 'cdp-syscats' }, systemGroups.map(systemCategoryNode)),
              ]
              : (split
                ? h('div', {
                  key: 'row',
                  className: 'cdp-rows cdp-rows-tight',
                  title: !systemText ? t('section.system.none') : undefined,
                },
                  h('span', { className: 'cdp-row-label' }, t('row.system')),
                  h('span', { className: 'cdp-row-val' }, '~' + compact(mainSystemTokens, locale)),
                  h('span', { className: 'cdp-row-pct' }, share(mainSystemTokens, capacity)))
                : null),
            systemText
              ? h('details', { key: 'text', className: 'cdp-details' },
                h('summary', { className: 'cdp-summary' },
                  h('span', { className: 'cdp-summary-text' }, t('system.show')),
                ),
                // The pre scrolls inside its own box, so the complete folded
                // prompt can be shown; the old 20K window cut the tail away on
                // long sessions even when the full text was available.
                h('pre', { className: 'cdp-pre' }, systemText.length > SYSTEM_STORE_CHARS ? systemText.slice(0, SYSTEM_STORE_CHARS) + '\n…' : systemText),
              )
              : null,
          ], undefined,
          t('section.system.hint') + '\n\n' + t('section.system.categories')
            + (systemResolved.source === 'log'
              ? '\n\n' + t('system.log')
              : (systemResolved.source === 'saved' ? '\n\n' + t('system.saved') : '')))

        const noticesSection = sysSplit && sysSplit.noticeCount > 0
          ? foldSection('notices', t('section.notices'),
            noticeSystemTokens !== undefined
              ? '~' + compact(noticeSystemTokens, locale) + ' · ' + share(noticeSystemTokens, capacity)
              : t('notices.count', { count: sysSplit.noticeCount }),
            [
              h('div', { key: 'row', className: 'cdp-rows cdp-rows-tight' },
                // The same label the breakdown prints for this row, with the
                // block count beside it so the detail and the main list match.
                h('span', { className: 'cdp-row-label' },
                  h('i', { className: 'cdp-swatch cdp-dot-sysmessages', 'aria-hidden': true }),
                  t('break.sysmessages'),
                  h('span', { className: 'cdp-muted' }, ' · ' + t('notices.count', { count: sysSplit.noticeCount }))),
                h('span', { className: 'cdp-row-val' }, '~' + compact(noticeSystemTokens, locale)),
                h('span', { className: 'cdp-row-pct' }, share(noticeSystemTokens, capacity)),
              ),
              h('ul', { key: 'list', className: 'cdp-list' }, noticeRows.slice(0, 40).map(row => [
                h('li', { key: row.key, className: 'cdp-item', title: row.label },
                  h('span', { className: 'cdp-mono' }, row.label || '—'),
                  ' · ' + row.count),
                h('li', { key: row.key + '-value', className: 'cdp-item-val' },
                  row.tokens === undefined ? '—' : '~' + compact(row.tokens, locale)),
                h('li', { key: row.key + '-pct', className: 'cdp-item-pct' }, share(row.tokens, capacity)),
              ]).concat(
                noticeRows.length > 40
                  ? [[
                    h('li', { key: 'notices-more', className: 'cdp-item' },
                      t('tools.more', { count: noticeRows.length - 40 })),
                    h('li', { key: 'notices-more-value', className: 'cdp-item-val' }, ''),
                    h('li', { key: 'notices-more-pct', className: 'cdp-item-pct' }, ''),
                  ]]
                  : [],
              )),
            ])
          : null

        const compactionSection = foldSection('compaction', t('section.compaction'),
          t('compaction.count', { count: compactions.length }),
          [
            // The row this section belongs to in the breakdown, with the same
            // name and number, so the detail covers the main list's Checkpoints.
            rowByKey('checkpoints') !== undefined
              ? h('div', { key: 'row', className: 'cdp-rows cdp-rows-tight' },
                h('span', { className: 'cdp-row-label' },
                  h('i', { className: 'cdp-swatch cdp-dot-checkpoints', 'aria-hidden': true }),
                  t('break.checkpoints')),
                h('span', { className: 'cdp-row-val' }, '~' + compact(rowByKey('checkpoints').tokens, locale)),
                h('span', { className: 'cdp-row-pct' }, share(rowByKey('checkpoints').tokens, capacity)))
              : null,
            compactions.length === 0
              ? h('p', { key: 'none', className: 'cdp-empty' }, t('section.compaction.none'))
              : h('div', { key: 'list', className: 'cdp-compactions' },
                compactions.map(entry => h('div', { key: entry.key, className: 'cdp-compaction' },
                  h('span', { className: 'cdp-compaction-when' },
                    entry.turn === null ? t('compaction.between') : t('compaction.turn', { turn: entry.turn })),
                  h('span', { className: 'cdp-item-val' }, formatWhen(entry.time, locale)),
                  h('span', { className: 'cdp-compaction-meta' },
                    [
                      // The measured size of the history the compaction
                      // replaced, straight from the summary event.
                      entry.compacted !== undefined
                        ? t('compaction.compacted', { value: '~' + compact(entry.compacted, locale) })
                        : null,
                      entry.compacted !== undefined && entry.output !== undefined
                        ? t('compaction.net', {
                          value: '~' + compact(Math.max(0, entry.compacted - entry.output), locale),
                        })
                        : null,
                      entry.items !== undefined
                        ? t('compaction.items', { count: entry.items })
                        : null,
                      // The summary request's own prompt only matters when the
                      // replaced size is unknown.
                      entry.input !== undefined && entry.compacted === undefined
                        ? t('compaction.input') + ' ~' + compact(entry.input, locale)
                        : null,
                      entry.output !== undefined ? t('compaction.summary') + ' ~' + compact(entry.output, locale) : null,
                    ].filter(Boolean).join('  ·  ')),
                ))),
            logState === 'running'
              ? h('p', { key: 'reading', className: 'cdp-hint' }, t('compaction.reading'))
              : logState === 'failed'
                ? h('p', { key: 'unavailable', className: 'cdp-hint' }, t('compaction.unavailable'))
                : null,
          ], undefined,
          logCompactionCount > 0
            ? (logCompactionCount === 1
              ? t('compaction.log.one')
              : (logCompactionCount >= compactions.length
                ? t('compaction.log.all', { count: logCompactionCount })
                : t('compaction.log', { count: logCompactionCount })))
            : undefined)

        const usageRow = (key, label, value, extra) => [
          h('span', { key: key + '-label', className: 'cdp-row-label' }, label),
          h('span', { key: key + '-value', className: 'cdp-row-val' }, value),
          h('span', { key: key + '-pct', className: 'cdp-row-pct' }, extra === undefined ? '' : extra),
        ]

        const lastTurn = toolUsage && toolUsage.lastTurn ? toolUsage.lastTurn : null
        const lastTurnHit = lastTurn && isNumber(lastTurn.hit)
          ? Math.max(0, Math.min(100, lastTurn.hit))
          : undefined
        const sessionHit = usageInfo && usageInfo.hit !== undefined
          ? Math.max(0, Math.min(100, usageInfo.hit))
          : undefined
        const hitRows = [
          {
            key: 'hit-turn',
            label: lastTurn && isNumber(lastTurn.turn)
              ? t('usage.hit.lastTurn', { turn: lastTurn.turn })
              : t('usage.hit.last'),
            value: lastTurnHit,
          },
          { key: 'hit-session', label: t('usage.hit.session'), value: sessionHit },
        ].filter(row => row.value !== undefined)

        const usageSection = usageInfo === null && hitRows.length === 0
          ? null
          : foldSection('usage', t('section.usage'),
            sessionHit !== undefined
              ? h('span', { style: { color: hitColor(sessionHit) } }, (Math.round(sessionHit * 10) / 10) + '%')
              : undefined,
            [
            hitRows.map(row => {
              const color = hitColor(row.value)
              return h('div', { key: row.key, className: 'cdp-hit' },
                h('span', { className: 'cdp-hit-label' }, row.label),
                h('span', { className: 'cdp-hit-value', style: { color } }, (Math.round(row.value * 10) / 10) + '%'),
                h('span', { className: 'cdp-hit-bar', 'aria-hidden': true },
                  h('span', {
                    className: 'cdp-hit-fill',
                    style: { width: row.value.toFixed(1) + '%', background: color },
                  }),
                ),
              )
            }),
            usageInfo === null
              ? null
              : h('div', { key: 'rows', className: 'cdp-rows' },
                [
                  usageRow('total', t('usage.total'), compact(usageInfo.total, locale), '100%'),
                  usageRow('input', t('usage.input'), compact(usageInfo.uncached, locale), share(usageInfo.uncached, usageInfo.total)),
                  usageRow('read', t('usage.read'), compact(usageInfo.read, locale), share(usageInfo.read, usageInfo.total)),
                  usageInfo.write > 0
                    ? usageRow('write', t('usage.write'), compact(usageInfo.write, locale), share(usageInfo.write, usageInfo.total))
                    : null,
                  usageRow('output', t('usage.output'), compact(usageInfo.output, locale), ''),
                ].filter(Boolean),
              ),
            ])

        // Context growth: the prompt size of every request in the session log,
        // newest request last in the chart and first in the list.
        const growthSteps = toolUsage && Array.isArray(toolUsage.steps) ? toolUsage.steps : []
        const growth = growthChart(growthSteps)
        // Every request the scan could read, newest first: the chart above it
        // already draws the whole series, so the list must not truncate it.
        const growthRows = React.useMemo(
          () => growthSteps.map((step, index) => ({ ...step, index: index + 1 })).reverse(),
          [growthSteps],
        )
        const growthMax = growthSteps.reduce((max, step) => Math.max(max, step.context), 1)

        const growthSection = toolUsage === null
          ? null
          : foldSection('growth', t('section.growth'),
            t('growth.summary', {
              steps: growthSteps.length,
              turns: isNumber(toolUsage.turns) ? toolUsage.turns : 0,
            }),
            growth === null
              ? [h('p', { key: 'empty', className: 'cdp-empty' }, t('growth.empty'))]
              : [
                h('svg', {
                  key: 'chart',
                  className: 'cdp-growth',
                  viewBox: '0 0 ' + growth.width + ' ' + growth.height,
                  preserveAspectRatio: 'none',
                  role: 'img',
                  'aria-label': t('section.growth'),
                },
                  h('path', { key: 'area', className: 'cdp-growth-area', d: growth.area }),
                  h('path', {
                    key: 'line',
                    className: 'cdp-growth-line',
                    d: growth.line,
                    'vector-effect': 'non-scaling-stroke',
                  }),
                  growth.dots.map((point, index) => h('circle', {
                    key: 'dot:' + index,
                    className: 'cdp-growth-dot' + (index === growth.dots.length - 1 ? ' cdp-growth-dot-last' : ''),
                    cx: point.x.toFixed(1),
                    cy: point.y.toFixed(1),
                    r: index === growth.dots.length - 1 ? 2.4 : 1.6,
                  })),
                ),
                growthOpen
                  ? h('ul', { key: 'list', className: 'cdp-growth-list' },
                    growthRows.flatMap(row => [
                      h('li', {
                        key: 'growth:' + row.index,
                        className: 'cdp-growth-item',
                        title: t('growth.turnStep', { turn: row.turn, step: row.step }),
                      }, t('growth.step', { index: row.index })),
                      h('li', {
                        key: 'growth:' + row.index + '-bar',
                        className: 'cdp-growth-track',
                        'aria-hidden': true,
                      }, h('span', {
                        className: 'cdp-growth-fill',
                        style: { width: Math.max(0, Math.min(100, row.context / growthMax * 100)).toFixed(1) + '%' },
                      })),
                      h('li', { key: 'growth:' + row.index + '-value', className: 'cdp-growth-val' },
                        compact(row.context, locale)),
                    ]))
                  : null,
              ],
            () => setGrowthOpen(true), t('growth.hint'))

        return h('div', { className: 'cdp-tab' },
          h('div', { className: 'cdp-tab-head' },
            h('h2', { className: 'cdp-tab-title' }, t('panel.title'), infoIcon('panel', t('panel.note' + (base.active === 'pressure' ? '.pressure' : '')))),
            h('span', { className: 'cdp-tab-fig' },
              available ? '~' + compact(used, locale) + ' / ' + compact(capacity, locale) : '—'),
          ),
          // The measurement base: one choice for the whole plugin. The strip
          // has the same control, and both read and write the same store, so
          // whichever one is used the other redraws on that base at once.
          h('div', { className: 'cdp-modes' },
            h('div', { className: 'cdp-mode-switch', role: 'group', 'aria-label': t('mode.group'), title: t('mode.group') },
              MODES.map(value => h('button', {
                key: 'mode:' + value,
                type: 'button',
                className: 'cdp-mode-btn',
                'aria-pressed': base.active === value,
                title: t('mode.' + value + '.title'),
                onClick: () => setMode(value),
              }, t('mode.' + value)))),
          ),
          h('div', { className: 'cdp-tab-pct' },
            available ? percent + '%' : '—',
            h('small', { title: t('row.used.title') }, t('row.used')),
            // The base explanation lives beside the usage figure it belongs
            // to: what the active base measures, how the rows share its total
            // and, when a base had to stand in for another, why.
            infoIcon('used',
              t('panel.subtitle.' + base.active) + ' ' + t('mode.' + base.active + '.caption')
                + (base.fallback === null ? '' : ' ' + t('mode.fallback.' + base.fallback)),
              base.fallback === null ? '' : 'cdp-info-warn'),
          ),
          viewHead,
          familyLegend,
          viewBody,
          hasBreak ? breakBlock : null,
          toolSection,
          messagesSection,
          systemSection,
          noticesSection,
          compactionSection,
          usageSection,
          growthSection,
        )
        } catch (error) {
          console.error('[context-detail] panel render failed', error)
          return h('div', { className: 'cdp-tab' },
            h('h2', { className: 'cdp-tab-title' }, t('panel.title')),
            h('pre', { className: 'cdp-pre' }, String((error && error.stack) || error)),
          )
        }
      }
    }

    return {
      inject: ['slots', 'locale', 'sidebarRight', 'sidebarRightTabs'],
      apply(ctx) {
        ctx.effect(() => adoptStyles(), 'context-detail styles')
        for (const locale of Object.keys(DICTS)) {
          ctx.effect(() => ctx.locale.register(NS, locale, DICTS[locale]), 'context-detail locale ' + locale)
        }

        const t = ctx.locale.bind(NS)
        // The skill catalog Remote is resolved at call time through ctx.get, so
        // its absence can never block this plugin's activation.
        const remoteRef = { current: null }
        const Panel = createPanel(ctx, t, remoteRef)
        const Strip = createStrip(ctx, t)

        ctx.effect(() => ctx.sidebarRightTabs.register({
          id: TAB_ID,
          kind: TAB_KIND,
          title: () => t('tab.title'),
          keepMounted: true,
        }), 'context-detail tab type')

        ctx.effect(() => ctx.slots.register({
          name: 'sidebar.right.pane.tab',
          key: TAB_ID,
        }, Panel), 'context-detail tab body')

        ctx.slots.inject('conversation.input.dock', () => ctx.slots.register({
          name: 'conversation.input.dock',
          id: 'context-detail',
          order: 30,
          label: () => t('strip.label'),
        }, Strip))
      },
    }
  },
})
