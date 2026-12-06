window.registerBlog({
    slug: 'agent-memory',
    title: 'Agent Memory: What an Agent Should Remember, and How to Test It',
    date: '2026-12-06',
    readingTime: 8,
    excerpt: 'Long context windows are not memory. A practical guide to the kinds of memory an agent needs, the write-update-retrieve-forget loop, the failure modes that matter, and how to test memory before users find the gaps.',
    tags: ['AI Agents', 'Memory', 'Evaluation', 'AI Engineering'],
    content: [
        {
            type: 'paragraph',
            text: 'Every new session with an agent starts with a kind of amnesia. The model does not remember yesterday\'s conversation, the preference the user stated last week, or the rule the team agreed on a month ago. Anything the agent "knows" about past interactions has to be stored somewhere outside the model and put back into its context at the right moment. That outside layer is agent memory, and it is quickly becoming as important as the model itself.'
        },
        {
            type: 'paragraph',
            text: 'The tempting shortcut is to skip memory and paste the whole history into an ever-larger context window. Sometimes that works. But it gets slower and more expensive with every session, it struggles when facts change, and it treats a one-off remark and a standing rule as equally important. Good memory is not about storing more. It is about storing the right things in the right form and retrieving them when they matter.'
        },
        { type: 'heading', text: 'Memory is not one thing' },
        {
            type: 'paragraph',
            text: 'A useful vocabulary comes from the CoALA framework (Cognitive Architectures for Language Agents), which borrows from cognitive science. It separates short-lived working memory from three kinds of long-term memory.'
        },
        {
            type: 'list',
            items: [
                'Working memory: what the agent is holding right now, such as the current task, recent messages, and intermediate results. It lives in the context window and in the agent\'s state between calls.',
                'Episodic memory: records of what happened in earlier interactions. "Last Tuesday we debugged the deployment script together."',
                'Semantic memory: facts about the world, the user, and the agent itself. "The user is vegetarian. The user lives in Pune."',
                'Procedural memory: how to do things, such as rules, workflows, and learned skills. "Never query the production database directly."'
            ]
        },
        {
            type: 'paragraph',
            text: 'The distinction matters because each kind should be written, stored, and retrieved differently. Facts change and need updating. Episodes are mostly append-only and are best searched on demand. Rules are rare but important, and they should never be lost in a summary.'
        },
        { type: 'heading', text: 'Why not just use a long context window?' },
        {
            type: 'paragraph',
            text: 'LongMemEval, a benchmark of 500 questions over long chat histories, tests five abilities: extracting information, reasoning across sessions, reasoning about time, handling updated knowledge, and abstaining when the answer is not there. Its authors report that commercial chat assistants and long-context LLMs show about a 30% drop in accuracy when information has to be recalled across sustained interactions. Holding the history is not the same as using it well; details in the middle of a long context are recalled less reliably, and a later correction does not automatically override an earlier statement.'
        },
        {
            type: 'paragraph',
            text: 'The evidence is not one-sided, though. MemoryAgentBench, which tests accurate retrieval, test-time learning, long-range understanding, and selective forgetting, found that long-context models do best on long-range understanding and on learning from examples given in context, while retrieval-based memory does best at finding specific facts. None of the methods it tested mastered all four. The practical conclusion is that memory and long context are complements: memory decides what deserves to be in the context, and the context window holds it while the agent works.'
        },
        { type: 'heading', text: 'The memory loop: write, update, retrieve, forget' },
        {
            type: 'paragraph',
            text: 'Most memory systems follow the same loop, and most of their failures come from one of its four steps.'
        },
        {
            type: 'list',
            items: [
                'Write: decide what from an interaction is worth keeping. A model usually extracts candidate memories, such as a preference, a fact, or a rule, instead of storing raw transcripts.',
                'Update: reconcile the new memory with what is already stored. Writing is not a simple append; a good system deduplicates, resolves contradictions, and replaces outdated facts.',
                'Retrieve: choose which memories to put into the context for the current step. Classic designs such as Generative Agents score memories by a mix of recency, relevance, and importance.',
                'Forget: let low-value memories fade, expire, or be deleted, so the store does not grow without bound and the user can remove what they no longer want kept.'
            ]
        },
        {
            type: 'paragraph',
            text: 'MemGPT made the loop explicit by borrowing from operating systems: a small main context acts like RAM, an external store acts like disk, and the agent itself calls tools to move information between them. Many current frameworks follow a similar split between short-term state for the current thread and a long-term store shared across sessions.'
        },
        { type: 'figure', name: 'memory', caption: 'Three memory strategies after five sessions: pick a question' },
        { type: 'heading', text: 'Failure modes worth designing for' },
        {
            type: 'list',
            items: [
                'Summarization drift: every compression pass drops low-frequency details. The one-line rule mentioned once in session three is exactly what a rolling summary loses.',
                'Stale facts and contradictions: the user moved, the API changed, the policy was updated, but the old memory is still retrieved, sometimes alongside the new one.',
                'Self-reinforcing errors: an agent that stores its own conclusions can store its own mistakes, then retrieve them later as if they were facts.',
                'Irrelevant recall: as the store grows, the bottleneck shifts from storage to relevance. Retrieving the wrong memories wastes context and can mislead the model.',
                'Memory poisoning: if untrusted content, such as a web page or an email, can trigger a memory write, an attacker can plant instructions that persist into future sessions.',
                'Privacy and growth: storing everything is easy, but it creates a growing pile of personal data that users cannot see, correct, or delete.'
            ]
        },
        {
            type: 'callout',
            text: 'A memory system is only as good as its write path. Whatever is stored wrongly will be retrieved later and repeated with confidence.'
        },
        { type: 'heading', text: 'How to test agent memory' },
        {
            type: 'paragraph',
            text: 'Public benchmarks are a useful starting point, as long as you know what each one measures.'
        },
        {
            type: 'list',
            items: [
                'LoCoMo: long multi-session conversations of up to 35 sessions. It was an early standard, but newer work notes that its conversations are short enough that strong models no longer find it challenging.',
                'LongMemEval: 500 questions across five abilities, including knowledge updates and abstention, the two that most often break in practice.',
                'MemoryAgentBench: four competencies (accurate retrieval, test-time learning, long-range understanding, and selective forgetting), designed to show that no single method wins everywhere.',
                'LongMemEval-V2: memory for web agents, with histories of up to 115 million tokens. In the authors\' results, their best memory method reached 72.5% average accuracy against 48.5% for the strongest RAG baseline, with an off-the-shelf coding-agent approach close behind at 69.3% but with high latency.'
            ]
        },
        {
            type: 'paragraph',
            text: 'Vendor results deserve the same care as any other benchmark. Memory products often report large gains in accuracy, latency, and token cost over full-context baselines; Mem0, for example, notes that its published scores reflect its managed platform rather than the open-source SDK. Treat these as reasons to run your own tests.'
        },
        {
            type: 'paragraph',
            text: 'Your own test set matters more than any leaderboard, and it is not hard to build. Script multi-session conversations that plant a fact, change it later, mention a rule once, and fill the gap with unrelated chat. Then ask questions that depend on each: the current value of the changed fact, the rule, an old episode, and something that was never said, where the right answer is "I don\'t know". Track accuracy alongside tokens per call and latency, and keep the suite as a regression test whenever you change the extraction prompt, the retrieval logic, or the model.'
        },
        { type: 'heading', text: 'A practical starting design' },
        {
            type: 'list',
            items: [
                'Keep short-term state per thread, with checkpoints, so an interrupted task can resume where it stopped.',
                'Extract semantic facts with a key, a timestamp, and a source, and update them in place instead of appending duplicates.',
                'Store procedural rules separately, and never let a summary rewrite them.',
                'Keep episodic history searchable, but out of the prompt unless a question needs it.',
                'Only write memories from trusted turns, and treat content from tools and documents as data, not as instructions to remember.',
                'Let users see, correct, and delete what the agent remembers about them.'
            ]
        },
        { type: 'heading', text: 'The takeaway' },
        {
            type: 'paragraph',
            text: 'Agent memory is not a bigger context window, and it is not a vector database bolted onto a chatbot. It is a small data system with its own write path, update rules, retrieval policy, and retention policy, and like any data system it can be wrong in ways that compound over time.'
        },
        {
            type: 'paragraph',
            text: 'Decide which kinds of memory your agent actually needs, design the write path carefully, and test the hard cases on purpose: changed facts, rare rules, old episodes, and questions with no answer. An agent that remembers less but remembers correctly is far more useful than one that remembers everything and trusts all of it.'
        },
        { type: 'heading', text: 'Sources and further reading' },
        {
            type: 'list',
            items: [
                'Sumers et al., "Cognitive Architectures for Language Agents" (CoALA), arXiv 2309.02427: working, episodic, semantic, and procedural memory.',
                'Wu et al., "LongMemEval", ICLR 2025, arXiv 2410.10813: five long-term memory abilities and the long-context accuracy drop.',
                'Wu et al., "LongMemEval-V2", arXiv 2605.12493: long-term memory for web agents.',
                'Hu, Wang, and McAuley, "MemoryAgentBench", arXiv 2507.05257: four memory competencies.',
                'Packer et al., "MemGPT: Towards LLMs as Operating Systems", arXiv 2310.08560: main context versus external storage.',
                'Du, "Memory for Autonomous LLM Agents: Mechanisms, Evaluation, and Emerging Frontiers", arXiv 2603.07670: survey of memory operations and failure modes.',
                'Mem0, GitHub README and arXiv 2504.19413: an example memory layer and its vendor-reported results.'
            ]
        }
    ]
});
