window.registerBlog({
    slug: 'vectorless-rag',
    title: 'Vectorless RAG: When You Don\'t Need a Vector Database',
    date: '2026-12-06',
    readingTime: 7,
    excerpt: 'Tree navigation, knowledge graphs, lexical search, and plain SQL can all retrieve context without embeddings. A practical look at what "vectorless RAG" really means, where it wins, and where vectors still earn their place.',
    tags: ['RAG', 'Retrieval', 'Knowledge Graphs', 'AI Engineering'],
    content: [
        {
            type: 'paragraph',
            text: 'For a while, "RAG" and "vector database" were almost synonyms. Split the documents into chunks, embed each chunk, store the vectors, and at query time return the chunks closest to the question. It is a good default, and it is still the right answer for many systems. But it carries assumptions that do not always hold: that meaning survives being cut into fixed-size pieces, that the most similar chunk is the most useful one, and that similarity is the best signal you have.'
        },
        {
            type: 'paragraph',
            text: 'A growing set of tools questions those assumptions. They retrieve context by navigating a document\'s structure, by walking a knowledge graph, by matching exact terms, or by querying data that was never text in the first place. "Vectorless RAG" is the loose label for this family. It is not one technique, and it is not a replacement for embeddings everywhere, but it is worth understanding, because the best retriever is the one that fits the shape of your data.'
        },
        { type: 'heading', text: 'What goes wrong with chunk-and-embed' },
        {
            type: 'paragraph',
            text: 'Long, structured documents are where similarity search struggles most. A 300-page annual report has a table of contents, sections that refer to each other, and numbers whose meaning depends on the heading above them. Chunking cuts those relationships, and similarity search then has to guess which fragment matters.'
        },
        {
            type: 'list',
            items: [
                'Context is lost at chunk boundaries: a table or an argument split across two chunks may never be retrieved together.',
                'Similar is not the same as relevant: the passage that answers the question may use different words from the question itself.',
                'Exact terms get blurred: product codes, clause numbers, and names are matched loosely when you need them matched exactly.',
                'Results are hard to explain: a similarity score says little about why a passage was chosen.'
            ]
        },
        {
            type: 'paragraph',
            text: 'None of these are fatal, and good pipelines work around them with overlap, metadata, hybrid search, and reranking. Vectorless approaches take a different route: they change what the index is.'
        },
        { type: 'heading', text: 'Approach 1: navigate the document like a reader' },
        {
            type: 'paragraph',
            text: 'PageIndex, from VectifyAI, builds a tree for each document that resembles a detailed table of contents: sections and subsections with page ranges and short summaries. At query time, an LLM reads that tree and decides which branch to open, the way a person would scan the contents page before turning to chapter four. The project describes this as reasoning-based retrieval, with no vector database involved.'
        },
        {
            type: 'paragraph',
            text: 'It targets long, structured documents: financial reports, legal and regulatory filings, technical manuals, and textbooks. The project reports indexing costs of about $0.001 per page, and its headline result is 98.7% accuracy on FinanceBench. That figure belongs to Mafin 2.5, a financial QA system built on top of PageIndex, and like the comparison against vector RAG in the README it comes from the vendor; I have not found an independent replication. The trade-off is also clear: every query spends LLM calls navigating the tree, so it is slower and costlier per question than a vector lookup, and published results cover individual documents of up to around a thousand pages rather than corpora of millions of chunks.'
        },
        {
            type: 'callout',
            text: 'Vectorless does not mean model-free. Tree navigation replaces a similarity lookup with LLM reasoning, which moves cost from indexing time to query time.'
        },
        { type: 'heading', text: 'Approach 2: retrieve from a graph of relationships' },
        {
            type: 'paragraph',
            text: 'Some questions are about how things connect: which services call this function, which contracts mention this supplier, which teams depend on this table. A knowledge graph stores those relationships explicitly. Graphify, for example, turns a codebase together with its docs, SQL schemas, configs, and PDFs into a graph you can query from a coding assistant. Code is parsed locally into a syntax tree, with no LLM and no embeddings; documents can go through an optional extraction pass. Queries then traverse the graph: find a node, follow its neighbors, or find the shortest path between two things.'
        },
        {
            type: 'paragraph',
            text: 'Microsoft\'s GraphRAG is often mentioned in the same breath, and it is a useful reference point, but it is not vectorless. It extracts entities and relationships, clusters them into communities, and writes summaries for each community, which makes it strong at broad questions about a whole corpus. Its standard pipeline still embeds text, and practitioners commonly report that graph extraction with an LLM is expensive to build and refresh.'
        },
        { type: 'heading', text: 'Approach 3: the retrievers we already had' },
        {
            type: 'paragraph',
            text: 'Some of the most effective vectorless retrieval is not new at all.'
        },
        {
            type: 'list',
            items: [
                'Lexical search with BM25 ranks passages by exact term overlap, weighted by how rare each term is. It is fast, cheap, explainable, and excellent at names, codes, and jargon.',
                'Structured queries answer questions about data that lives in tables. When the answer is a number in PostgreSQL, a well-guarded SQL query beats any retrieved paragraph.',
                'Agentic search lets the model use tools such as file listing and grep to explore a codebase or document set step by step, the way a developer would, rather than relying on a prebuilt index.'
            ]
        },
        {
            type: 'paragraph',
            text: 'The "Ask my portfolio" assistant on this site is a small example: it answers questions with BM25 and MMR over the site\'s own text, with no embeddings at all, and its retrieval trace shows exactly why each passage was chosen. For a corpus this small and this specific, that is all it needs.'
        },
        { type: 'figure', name: 'retrievers', caption: 'One report, three retrievers: pick a question' },
        { type: 'heading', text: 'Not every new index is vectorless' },
        {
            type: 'paragraph',
            text: 'It is easy to lump every alternative to a standard vector database into this trend, but some of them still rely on embeddings. LEANN is a good example: it is a vector index that saves storage by recomputing embeddings on the fly instead of storing them, and its authors report storage savings of up to 97%. That makes vector search cheaper to run on a laptop; it does not remove vectors. The useful question is not "vectors or no vectors" but what each index makes cheap, and what it makes expensive.'
        },
        { type: 'heading', text: 'When vectors still win' },
        {
            type: 'paragraph',
            text: 'Embeddings remain the right tool when meaning matters more than wording and the corpus is large and loosely structured: support tickets, product catalogs, chat logs, and collections of short documents where paraphrase is common and there is no table of contents to navigate. They also win on predictable query latency and cost at scale, because a vector lookup does not need an LLM call. In practice, the strongest systems are often hybrid: a fast first pass with vectors or BM25 to build a shortlist, followed by a reranker, an LLM, or structure-aware navigation to choose what actually goes into the prompt.'
        },
        { type: 'heading', text: 'Choosing a retriever' },
        {
            type: 'list',
            items: [
                'A few long, structured documents where accuracy matters most: try tree navigation.',
                'Questions about relationships across code, systems, or entities: build a graph.',
                'Names, codes, identifiers, and jargon: start with BM25, or add it to a hybrid search.',
                'Numbers and facts that live in tables: query the database directly.',
                'Large, loosely structured text with lots of paraphrase: use embeddings, ideally with lexical search and a reranker.'
            ]
        },
        {
            type: 'paragraph',
            text: 'Whatever you choose, evaluate retrieval on its own before judging the final answers. Build a small set of real questions with the passages that should be found, and measure whether each approach finds them, how long it takes, and what it costs. That is the only fair way to compare an LLM navigating a tree with a millisecond vector lookup.'
        },
        { type: 'heading', text: 'The takeaway' },
        {
            type: 'paragraph',
            text: 'Vectorless RAG is less a rejection of embeddings than a reminder that retrieval is a design choice. Documents have structure, codebases have relationships, and databases have schemas; a good retriever uses them instead of flattening everything into chunks.'
        },
        {
            type: 'paragraph',
            text: 'Start from the shape of your data and the questions people actually ask. Sometimes the answer is a vector database. Sometimes it is a table of contents, a graph, a BM25 index, or a SQL query. Often it is two of them working together.'
        },
        { type: 'heading', text: 'Sources and further reading' },
        {
            type: 'list',
            items: [
                'PageIndex (VectifyAI), GitHub README and pageindex.ai: tree index, indexing cost, and benchmark claims.',
                'PageIndex blog, "Mafin 2.5": the 98.7% FinanceBench result and its setup.',
                'Graphify (Graphify-Labs), GitHub README: code and document knowledge graphs without a vector store.',
                'Microsoft GraphRAG documentation: indexing pipeline and global, local, and DRIFT search.',
                'LEANN (StarTrail-org), GitHub README and arXiv paper 2506.08276: storage-efficient vector search.',
                'Hacker News discussion of PageIndex (August 2025): practitioner views on scale, latency, and cost.'
            ]
        }
    ]
});
