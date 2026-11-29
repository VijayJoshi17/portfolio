window.registerBlog({
    slug: 'harness-engineering-agents',
    title: 'Harness Engineering: The Operating System Around an AI Agent',
    date: '2026-11-29',
    readingTime: 8,
    excerpt: 'A practical guide to Agent = Model + Harness: how guides, sensors, context, tools, memory, permissions, and observability turn a capable model into a reliable agent.',
    tags: ['AI Agents', 'Harness Engineering', 'Agentic Systems', 'AI Engineering'],
    content: [
        {
            type: 'paragraph',
            text: 'A strong model is not yet a dependable agent. The model predicts the next useful action; the surrounding software gives that action a workspace, information, constraints, tools, and a way to verify the result. The formula is simple: Agent = Model + Harness.'
        },
        {
            type: 'paragraph',
            text: 'That harness is not a better prompt alone. It includes the repository instructions, context pipelines, tool interfaces, memory, orchestration, permissions, sandboxes, hooks, tests, and observability that shape what the agent can do and whether a finished result is trustworthy.'
        },
        { type: 'figure', name: 'harness', caption: 'The agent steering loop: guides lead, actions run, sensors verify, and failures tighten the harness' },
        { type: 'heading', text: 'Why prompt engineering became harness engineering' },
        {
            type: 'paragraph',
            text: 'Prompt engineering optimizes a single instruction. Context engineering optimizes everything the model can currently see. Harness engineering goes further: it designs the execution environment in which the model repeatedly reasons, acts, observes, and adapts. Prompt and context techniques remain inside the harness; they are no longer the whole system.'
        },
        {
            type: 'paragraph',
            text: 'This shift is especially visible in coding agents. Mitchell Hashimoto describes the practical ratchet clearly: when an agent makes a mistake, improve the system so it is unlikely to repeat that mistake. The OpenAI team behind Codex similarly found that building with agent-first workflows required engineers to spend their time designing environments, specification structures, and feedback loops rather than manually editing every line.'
        },
        {
            type: 'callout',
            text: 'Every agent mistake is a design input. If the harness learns nothing, the team pays for the same failure forever.'
        },
        { type: 'heading', text: 'Guides steer before the agent acts' },
        {
            type: 'paragraph',
            text: 'Guides are feedforward controls. They shape the first attempt by explaining the task, the repository, and the boundaries of acceptable action. A guide might be an AGENTS.md file, a system prompt, a skill, an architectural rule, a tool description, or a task plan.'
        },
        {
            type: 'list',
            items: [
                'Always-loaded rules: build commands, language conventions, and repository layout.',
                'On-demand skills: procedures for migrations, releases, reviews, or unfamiliar services.',
                'Tool contracts: narrow names, typed arguments, allowed effects, and concrete examples.',
                'Task specifications: goals, acceptance criteria, constraints, and expected evidence.',
                'Architecture boundaries: modules that may depend on one another and generated files that must not be edited.'
            ]
        },
        {
            type: 'paragraph',
            text: 'Guides increase the probability of a good first attempt, but they do not enforce behavior. An agent can ignore a rule, misunderstand its scope, or encounter a convention that is not written down. That is why a useful repository is a map, not a 1,000-page manual: a short entry point should point to deeper, verified sources of truth through progressive disclosure.'
        },
        { type: 'heading', text: 'Sensors verify after the agent acts' },
        {
            type: 'paragraph',
            text: 'Sensors are feedback controls. They observe work and send a result back into the agent loop. The strongest harnesses make those results both mechanically useful and understandable to the agent. A custom lint error that explains the violation and the local fix is more valuable than a generic failure code.'
        },
        {
            type: 'list',
            items: [
                'Computational sensors: linters, formatters, type checks, unit tests, integration tests, and schema validation.',
                'Structural sensors: dependency boundaries, generated-file checks, architecture fitness functions, and migration compatibility.',
                'Inferential sensors: AI code review, rubric-based judges, semantic diff review, and UI intent checks.',
                'Runtime sensors: logs, traces, metrics, latency budgets, error rates, and browser automation.',
                'Lifecycle sensors: pre-commit hooks, pull-request checks, deployment smoke tests, and recurring drift audits.'
            ]
        },
        {
            type: 'callout',
            text: 'Guides tell an agent what to do. Sensors prove whether it happened. The best harness connects the two in a short, repeatable loop.'
        },
        { type: 'heading', text: 'Make the application legible to the agent' },
        {
            type: 'paragraph',
            text: 'An agent can only use the state and tools that the harness exposes. “Run the tests” is not enough if the test command, environment, and failure format are hidden. Nor is browser UI verification useful if the agent can inspect neither the DOM nor runtime errors.'
        },
        {
            type: 'paragraph',
            text: 'The OpenAI Codex case study made application behavior legible through isolated worktrees, browser control, screenshots, DOM snapshots, logs, metrics, and traces. Repository knowledge lived in structured documents that were versioned beside the code. The principle is broader than coding: any fact available to a human but absent from the agent environment is effectively nonexistent to the agent.'
        },
        {
            type: 'list',
            items: [
                'Expose concise build and verification commands.',
                'Run each task in an isolated workspace so state cannot leak across attempts.',
                'Give the agent a browser or API view of the user-visible behavior.',
                'Attach relevant logs and traces to the task instead of requiring human copy-paste.',
                'Keep architecture decisions, plans, and technical debt beside the implementation.'
            ]
        },
        { type: 'heading', text: 'Separate policy, context, and execution' },
        {
            type: 'paragraph',
            text: 'A resilient harness separates the agent’s reasoning context from the mechanisms that enforce a policy. Prompts are easy to update and easy to bypass; hooks and tool restrictions are better at stopping dangerous or deterministic failures. Use a prompt for intent, but use executable checks for invariants.'
        },
        {
            type: 'paragraph',
            text: 'For example, an instruction to “never expose secrets” is a guide. A secret scanner in pre-commit and CI is a sensor. Tool allowlists, filesystem boundaries, network restrictions, and human approval gates are permissions and sandbox controls. Keep them as close to the irreversible effect as possible.'
        },
        { type: 'heading', text: 'A practical starting harness' },
        {
            type: 'list',
            items: [
                'Create a short repository guide that points to architecture, build, test, and release sources of truth.',
                'Give the agent typed tools for the few operations it is allowed to perform.',
                'Run formatting and fast tests automatically after every implementation pass.',
                'Add one semantic review step for the requirements that static checks cannot express.',
                'Isolate changes in a worktree or container and make all generated state disposable.',
                'Record plans, decisions, and verification evidence in files that both humans and agents can read.',
                'Log tool calls, retries, cost, latency, and terminal failures.',
                'Fix only the harness components connected to observed failures; avoid aspirational rules.'
            ]
        },
        { type: 'heading', text: 'How to improve the harness safely' },
        {
            type: 'paragraph',
            text: 'Treat harness changes like production software changes. Add one guide or sensor for a real failure, write a regression case, measure the effect, and inspect the resulting latency and token cost. Broadly adding rules can reduce the agent’s usable context and create competing instructions; broadly adding sensors can make the loop slow and noisy.'
        },
        {
            type: 'paragraph',
            text: 'The ratchet is not “make every rule permanent.” It is “make observed failures harder to repeat.” Remove constraints that became redundant, tune checks that generate excessive noise, and document why each significant harness component exists. A good harness is both tighter and more precise over time.'
        },
        { type: 'heading', text: 'The takeaway' },
        {
            type: 'paragraph',
            text: 'Harness engineering is the discipline of making agent behavior legible, constrained, observable, and recoverable. The model supplies reasoning; the harness supplies state, tools, context, policy, feedback, and the loop that turns a good attempt into a verified outcome.'
        },
        {
            type: 'paragraph',
            text: 'Start small. Give the agent a map, a workspace, one tool, and one dependable check. Then let failures become permanent improvements. That is how a demo agent becomes a production system without asking the model to remember every rule, know every document, or inspect every consequence.'
        },
        { type: 'heading', text: 'Sources and further reading' },
        {
            type: 'list',
            items: [
                'OpenAI, “Harness engineering: leveraging Codex in an agent-first world” (2026).',
                'Mitchell Hashimoto, “My AI Adoption Journey” (2026).',
                'Birgitta Böckeler / Martin Fowler, “Harness engineering for coding agent users” (2026).',
                'Addy Osmani, “Agent Harness Engineering” (2026).',
                'Anthropic, “Effective context engineering for AI agents” (2025).',
                'LangChain, “The Anatomy of an Agent Harness” (2026).'
            ]
        }
    ]
});
