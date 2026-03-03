const modules = [
  {
    number: "01",
    title: "What is Claude Code?",
    description:
      "Claude Code is Anthropic's official CLI tool that brings Claude directly into your terminal. It understands your codebase, runs commands, edits files, and manages git — all through natural language.",
    items: [
      "Agentic coding assistant that lives in your terminal",
      "Reads, searches, and edits files across your project",
      "Runs shell commands and interprets results",
      "Manages git workflow: commits, branches, PRs",
    ],
    accent: "bg-orange-500",
  },
  {
    number: "02",
    title: "Getting Started",
    description:
      "Install Claude Code globally with npm, then run it inside any project directory. It picks up context from your codebase automatically.",
    items: [
      "npm install -g @anthropic-ai/claude-code",
      "cd your-project && claude",
      "Use CLAUDE.md to give project-specific guidance",
      "Configure with /config or settings.json",
    ],
    code: true,
    accent: "bg-blue-500",
  },
  {
    number: "03",
    title: "Core Workflows",
    description:
      "Claude Code handles the full development lifecycle — from exploring unfamiliar code to shipping polished pull requests.",
    items: [
      "Ask questions: \"How does auth work in this app?\"",
      "Fix bugs: \"The login form crashes on empty email\"",
      "Add features: \"Add dark mode toggle to the navbar\"",
      "Refactor: \"Extract this into a reusable hook\"",
    ],
    accent: "bg-emerald-500",
  },
  {
    number: "04",
    title: "Slash Commands",
    description:
      "Slash commands provide quick access to common operations without typing full instructions.",
    items: [
      "/help — Get help with Claude Code features",
      "/init — Generate a CLAUDE.md for your project",
      "/compact — Compress conversation context",
      "/clear — Reset conversation history",
    ],
    code: true,
    accent: "bg-violet-500",
  },
  {
    number: "05",
    title: "Best Practices",
    description:
      "Get the most out of Claude Code by being specific, iterating quickly, and leveraging its understanding of your full codebase.",
    items: [
      "Be specific: mention file names, function names, line numbers",
      "Use CLAUDE.md to document project conventions",
      "Let Claude run tests after making changes",
      "Review diffs before accepting — you're always in control",
    ],
    accent: "bg-rose-500",
  },
  {
    number: "06",
    title: "Advanced Features",
    description:
      "Power users can extend Claude Code with custom tools, hooks, and multi-agent workflows for complex tasks.",
    items: [
      "Hooks: run shell commands on tool-call events",
      "MCP servers: connect external tools and data sources",
      "Headless mode: run Claude in CI/CD pipelines",
      "Sub-agents: parallelize research and code tasks",
    ],
    accent: "bg-amber-500",
  },
];

function ModuleCard({
  mod,
}: {
  mod: (typeof modules)[number];
}) {
  return (
    <div className="group rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition-all hover:border-white/20 hover:bg-white/[0.06]">
      <div className="mb-4 flex items-center gap-3">
        <span
          className={`${mod.accent} flex h-10 w-10 items-center justify-center rounded-lg text-sm font-bold text-white`}
        >
          {mod.number}
        </span>
        <h2 className="text-xl font-semibold text-white">{mod.title}</h2>
      </div>
      <p className="mb-6 leading-relaxed text-neutral-400">
        {mod.description}
      </p>
      <ul className="space-y-3">
        {mod.items.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-600" />
            {mod.code ? (
              <code className="font-mono text-sm text-neutral-300">{item}</code>
            ) : (
              <span className="text-sm text-neutral-300">{item}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Hero */}
      <header className="flex flex-col items-center px-6 pt-24 pb-16 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-neutral-400">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Training Guide
        </div>
        <h1 className="mb-4 max-w-3xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
          Claude Code
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-neutral-400">
          Learn how to use Anthropic&apos;s agentic coding tool to build, debug,
          and ship software faster — all from your terminal.
        </p>
      </header>

      {/* Modules grid */}
      <main className="mx-auto max-w-6xl px-6 pb-24">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {modules.map((mod) => (
            <ModuleCard key={mod.number} mod={mod} />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-sm text-neutral-500">
        Built with Claude Code &middot; claude.ai/code
      </footer>
    </div>
  );
}
