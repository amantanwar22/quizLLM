const questions = [
  {
    code: "LLM-1",
    question: "What is the main ability that distinguishes Generative AI from traditional AI?",
    options: { a: "It classifies data into categories", b: "It predicts future trends", c: "It creates entirely new content", d: "It only analyzes existing information" },
    correct: "c"
  },
  {
    code: "LLM-2",
    question: "Large Language Models (LLMs) are primarily designed to:",
    options: { a: "Generate and understand human-like text", b: "Predict stock prices", c: "Detect spam in emails", d: "Process only images" },
    correct: "a"
  },
  {
    code: "LLM-3",
    question: "Which of the following best describes how an LLM generates responses?",
    options: { a: "By memorizing sentences exactly as they appear", b: "By statistically predicting the next likely word sequence", c: "By translating text word for word", d: "By using random word generation" },
    correct: "b"
  },
  {
    code: "LLM-4",
    question: "What makes LLMs powerful for multiple tasks like storytelling or coding?",
    options: { a: "They are programmed with predefined answers", b: "They use massive text datasets and learn linguistic patterns", c: "They imitate human memory structures", d: "They rely only on grammatical rules" },
    correct: "b"
  },
  {
    code: "LLM-5",
    question: "Which of the following is not an example of generative AI output?",
    options: { a: "A chatbot writing a poem", b: "A model generating AI art", c: "An algorithm sorting emails into folders", d: "A program creating code from a prompt" },
    correct: "c"
  },

  {
    code: "LLM-6",
    question: "What is the core mechanism that enables transformers to understand context?",
    options: { a: "Reinforcement learning", b: "Self-attention", c: "Linear regression", d: "Gradient boosting" },
    correct: "b"
  },
  {
    code: "LLM-7",
    question: "The transformer architecture allows LLMs to be fast and scalable because:",
    options: { a: "It processes tokens sequentially", b: "It processes tokens in parallel", c: "It ignores context", d: "It uses fixed-length sentences" },
    correct: "b"
  },
  {
    code: "LLM-8",
    question: "In LLM text generation, what happens after self-attention?",
    options: { a: "Tokens are discarded", b: "Feed-forward layers compute next-token probabilities", c: "The model restarts training", d: "Words are replaced randomly" },
    correct: "b"
  },
  {
    code: "LLM-9",
    question: "Why do LLMs often predict 'mat' after 'The cat sat on the '?",
    options: { a: "It memorized the phrase", b: "It learned this association statistically from data", c: "It uses grammar-checking rules", d: "It generates randomly" },
    correct: "b"
  },
  {
    code: "LLM-10",
    question: "What role does tokenization play before text enters a transformer?",
    options: { a: "It decorates text for readability", b: "It splits text into smaller units the model can process", c: "It compresses the data file", d: "It filters out uncommon words" },
    correct: "b"
  },

  {
    code: "LLM-11",
    question: "Which tokenization approach handles rare or unknown words best?",
    options: { a: "Word-level", b: "Subword-level", c: "Character-level", d: "Phrase-level" },
    correct: "b"
  },
  {
    code: "LLM-12",
    question: "In the sentence 'I love AI', how many tokens appear with word-level tokenization?",
    options: { a: "2", b: "3", c: "4", d: "5" },
    correct: "b"
  },
  {
    code: "LLM-13",
    question: "Character-level tokenization of 'Hi' results in:",
    options: { a: "['Hi']", b: "['H','i']", c: "['H','i',' ']", d: "['H',' ']" },
    correct: "b"
  },
  {
    code: "LLM-14",
    question: "Tokenization determines a model’s:",
    options: { a: "Maximum context length", b: "Image resolution", c: "Audio sampling rate", d: "Hardware requirement" },
    correct: "a"
  },
  {
    code: "LLM-15",
    question: "What is the purpose of tokenization in LLMs?",
    options: { a: "To improve text formatting", b: "To represent text numerically for processing", c: "To remove punctuation", d: "To summarize text" },
    correct: "b"
  },

  {
    code: "LLM-16",
    question: "What do embeddings represent in LLMs?",
    options: { a: "Exact word spellings", b: "Numeric representations capturing meaning", c: "Random identifiers for tokens", d: "Parts of speech" },
    correct: "b"
  },
  {
    code: "LLM-17",
    question: "Words with similar meanings have embeddings that are:",
    options: { a: "Far apart in vector space", b: "Close together in vector space", c: "Randomly scattered", d: "Identical" },
    correct: "b"
  },
  {
    code: "LLM-18",
    question: "Which pair would likely have closer embeddings?",
    options: { a: "Car and Vehicle", b: "Car and Banana", c: "Dog and Laptop", d: "Pen and Mountain" },
    correct: "a"
  },
  {
    code: "LLM-19",
    question: "Embeddings are most useful for:",
    options: { a: "Drawing charts", b: "Semantic search and clustering", c: "Detecting grammatical errors", d: "Image enhancement" },
    correct: "b"
  },
  {
    code: "LLM-20",
    question: "Why are 'King' and 'Queen' close in embedding space?",
    options: { a: "Same letter count", b: "Appear in the same sentence", c: "Their vectors encode similar semantic roles", d: "Both are capitalized" },
    correct: "c"
  },

  {
    code: "LLM-21",
    question: "What does the term context window refer to?",
    options: { a: "Total words in paragraph", b: "Maximum number of tokens the model can process at once", c: "Characters per word", d: "Memory size" },
    correct: "b"
  },
  {
    code: "LLM-22",
    question: "Why is chunking used with long documents?",
    options: { a: "To add more detail", b: "To divide text into smaller pieces within token limits", c: "To change formatting", d: "To remove redundant words" },
    correct: "b"
  },
  {
    code: "LLM-23",
    question: "How does chunking support RAG pipelines?",
    options: { a: "Allows separate embedding and retrieval", b: "Compresses entire document", c: "Translates data", d: "Removes low-scoring tokens" },
    correct: "a"
  },
  {
    code: "LLM-24",
    question: "Chunking a 5000-word document into 1000-word parts helps because:",
    options: { a: "Increases accuracy", b: "Each chunk fits within token limits", c: "Reduces word count", d: "Trains the model" },
    correct: "b"
  },
  {
    code: "LLM-25",
    question: "Best analogy for chunking?",
    options: { a: "Cutting a sentence into Lego blocks", b: "Dividing a long book into chapters", c: "Mixing colors", d: "Sorting alphabetically" },
    correct: "b"
  },

  {
    code: "LLM-26",
    question: "What do vector databases primarily store?",
    options: { a: "Raw text", b: "Tokenized words", c: "Numerical embeddings", d: "JSON metadata" },
    correct: "c"
  },
  {
    code: "LLM-27",
    question: "Which metric is commonly used to find similar embeddings?",
    options: { a: "Manhattan distance", b: "Cosine similarity", c: "Hamming distance", d: "Pearson correlation" },
    correct: "b"
  },
  {
    code: "LLM-28",
    question: "What makes vector databases different from traditional databases?",
    options: { a: "Store structured rows", b: "Compare semantic meaning", c: "Use SQL only", d: "Store only images" },
    correct: "b"
  },
  {
    code: "LLM-29",
    question: "In RAG systems, what is the role of a vector database?",
    options: { a: "User authentication", b: "Retrieve relevant context", c: "Generate embeddings", d: "Fine-tune the LLM" },
    correct: "b"
  },
  {
    code: "LLM-30",
    question: "A vector database is like:",
    options: { a: "Dictionary of exact words", b: "Spreadsheet", c: "Library organized by meaning", d: "File directory" },
    correct: "c"
  },

  {
    code: "LLM-31",
    question: "What is the main goal of similarity search?",
    options: { a: "Find identical words", b: "Find text chunks with similar meanings", c: "Find longest chunk", d: "Find most frequent word" },
    correct: "b"
  },
  {
    code: "LLM-32",
    question: "What must both query and chunks be converted into?",
    options: { a: "Tokens", b: "Embeddings", c: "Strings", d: "HTML" },
    correct: "b"
  },
  {
    code: "LLM-33",
    question: "Which mathematical operation measures similarity?",
    options: { a: "Multiplication", b: "Cosine similarity", c: "Factorial", d: "Sorting" },
    correct: "b"
  },
  {
    code: "LLM-34",
    question: "What is retrieved from similarity search?",
    options: { a: "Exact copies", b: "Most semantically relevant chunks", c: "Random samples", d: "Document titles only" },
    correct: "b"
  },
  {
    code: "LLM-35",
    question: "Similarity search is like:",
    options: { a: "Matching fingerprints of meaning", b: "Comparing dictionary definitions", c: "Sorting by word count", d: "Counting tokens" },
    correct: "a"
  },

  {
    code: "LLM-36",
    question: "What does RAG stand for?",
    options: { a: "Recurrent AI Generator", b: "Retrieval-Augmented Generation", c: "Randomized Auto Generation", d: "Reinforced Artificial Graph" },
    correct: "b"
  },
  {
    code: "LLM-37",
    question: "Main advantage of RAG systems?",
    options: { a: "Generate from random data", b: "Use retrieved context for accuracy", c: "Replace vector DBs", d: "Skip training" },
    correct: "b"
  },
  {
    code: "LLM-38",
    question: "What kind of data do RAG systems retrieve?",
    options: { a: "Model weights", b: "Relevant external knowledge", c: "Stopwords", d: "Random embeddings" },
    correct: "b"
  },
  {
    code: "LLM-39",
    question: "RAG is often used for:",
    options: { a: "Gaming", b: "Factual Q&A and enterprise search", c: "Video generation", d: "Text summarization only" },
    correct: "b"
  },
  {
    code: "LLM-40",
    question: "In RAG, the LLM works like:",
    options: { a: "Random generator", b: "Researcher checking references", c: "Web browser", d: "Simple chatbot" },
    correct: "b"
  },

  {
    code: "LLM-41",
    question: "What is the first step in RAG?",
    options: { a: "Model generation", b: "Data chunking", c: "Training", d: "Visualization" },
    correct: "b"
  },
  {
    code: "LLM-42",
    question: "After chunking, what comes next?",
    options: { a: "Embedding each chunk", b: "Training loops", c: "Tokenizing", d: "Building GUI" },
    correct: "a"
  },
  {
    code: "LLM-43",
    question: "After embeddings are stored, what happens?",
    options: { a: "System forgets them", b: "Queries are matched with similar embeddings", c: "Used for fine-tuning", d: "Visualized in charts" },
    correct: "b"
  },
  {
    code: "LLM-44",
    question: "Final step in RAG?",
    options: { a: "LLM generates answer using retrieved context", b: "Delete embeddings", c: "User selects chunks", d: "Re-embedding" },
    correct: "a"
  },
  {
    code: "LLM-45",
    question: "Why is retrieval important before generation?",
    options: { a: "Adds verified external knowledge", b: "Speeds up GPU", c: "Prevents token errors", d: "Replaces reasoning" },
    correct: "a"
  },

  {
    code: "LLM-46",
    question: "What is prompt engineering?",
    options: { a: "Designing effective inputs", b: "Training a neural network", c: "Building APIs", d: "Tokenizing data" },
    correct: "a"
  },
  {
    code: "LLM-47",
    question: "Why does prompt design matter?",
    options: { a: "Affects tone, clarity, accuracy", b: "Increases embedding size", c: "Reduces latency", d: "Trains faster" },
    correct: "a"
  },
  {
    code: "LLM-48",
    question: "Which is a good prompt example?",
    options: { a: "Explain Python.", b: "Explain Python for a beginner with an example.", c: "Python explain me.", d: "Python info pls." },
    correct: "b"
  },
  {
    code: "LLM-49",
    question: "A well-designed prompt is:",
    options: { a: "Vague and short", b: "Clear, specific, and structured", c: "Random", d: "Avoids context" },
    correct: "b"
  },
  {
    code: "LLM-50",
    question: "Prompt engineering is similar to:",
    options: { a: "Giving clear instructions to a teammate", b: "Debugging code", c: "Building hardware", d: "Writing datasets" },
    correct: "a"
  },
  {
    code: "LLM-51",
    question: "What does a context window define in an LLM?",
    options: { a: "How many users can interact at once", b: "How many tokens the model can process at a time", c: "The storage limit of the system", d: "The number of hidden layers in the network" },
    correct: "b"
  },
  {
    code: "LLM-52",
    question: "Which mechanism allows LLMs to understand word relationships in text?",
    options: { a: "Pooling", b: "Self-attention", c: "Normalization", d: "Embedding scaling" },
    correct: "b"
  },
  {
    code: "LLM-53",
    question: "What is the main purpose of the attention mechanism?",
    options: { a: "To translate text", b: "To highlight important parts of the input", c: "To reduce model parameters", d: "To increase batch size" },
    correct: "b"
  },
  {
    code: "LLM-54",
    question: "In the sentence 'Alice went to the market. She bought apples,' what does attention help with?",
    options: { a: "Grammar correction", b: "Determining that 'She' refers to 'Alice'", c: "Word counting", d: "Tokenization" },
    correct: "b"
  },
  {
    code: "LLM-55",
    question: "How can you imagine attention intuitively?",
    options: { a: "Like random guessing", b: "Like highlighting key words while reading", c: "Like storing data in memory", d: "Like translating text" },
    correct: "b"
  },

  {
    code: "LLM-56",
    question: "What is fine-tuning in LLMs?",
    options: { a: "Training a model from scratch", b: "Adjusting an existing pre-trained model for a specific task", c: "Compressing model size", d: "Translating between languages" },
    correct: "b"
  },
  {
    code: "LLM-57",
    question: "What is a key advantage of using adapters instead of full fine-tuning?",
    options: { a: "Adapters require less data and computational cost", b: "Adapters completely retrain the model", c: "Adapters remove embeddings", d: "Adapters increase token count" },
    correct: "a"
  },
  {
    code: "LLM-58",
    question: "Which approach changes fewer parameters of the model?",
    options: { a: "Fine-tuning", b: "Adapters", c: "Reinforcement training", d: "Pretraining" },
    correct: "b"
  },
  {
    code: "LLM-59",
    question: "When should full fine-tuning be preferred?",
    options: { a: "When accuracy is not important", b: "When large task-specific data and resources are available", c: "When model updates must be minimal", d: "When working with short prompts only" },
    correct: "b"
  },
  {
    code: "LLM-60",
    question: "Which option best describes adapters in LLMs?",
    options: { a: "Lightweight modules that add new skills", b: "Layers for tokenization", c: "Tools for data storage", d: "Mechanisms for context retrieval" },
    correct: "a"
  },

  {
    code: "LLM-61",
    question: "What does short-term memory in LLMs refer to?",
    options: { a: "Stored embeddings in a database", b: "Tokens within the model’s context window", c: "Fine-tuned parameters", d: "Cached API responses" },
    correct: "b"
  },
  {
    code: "LLM-62",
    question: "What happens when the context window is exceeded?",
    options: { a: "The model crashes", b: "Earlier tokens are forgotten", c: "The model automatically expands", d: "Tokens are saved in permanent memory" },
    correct: "b"
  },
  {
    code: "LLM-63",
    question: "What enables long-term memory in LLMs?",
    options: { a: "Random token generation", b: "External tools like RAG or vector databases", c: "Context expansion commands", d: "Manual parameter updates" },
    correct: "b"
  },
  {
    code: "LLM-64",
    question: "Which analogy best describes short-term vs. long-term memory?",
    options: { a: "Desk notes vs. library references", b: "Disk drive vs. RAM", c: "Tokenizer vs. embedding", d: "Table vs. row" },
    correct: "a"
  },
  {
    code: "LLM-65",
    question: "What is the limitation of LLM short-term memory?",
    options: { a: "It cannot generate new text", b: "It forgets past context after a token limit", c: "It cannot store embeddings", d: "It ignores prompts" },
    correct: "b"
  },

  {
    code: "LLM-66",
    question: "What is the first step in building a RAG pipeline?",
    options: { a: "Generating embeddings", b: "Preparing and chunking the data", c: "Running inference", d: "Training a new model" },
    correct: "b"
  },
  {
    code: "LLM-67",
    question: "After chunking, what’s the next step?",
    options: { a: "Tokenizing", b: "Embedding the text chunks", c: "Compressing them", d: "Translating them" },
    correct: "b"
  },
  {
    code: "LLM-68",
    question: "Where are embeddings stored in a RAG pipeline?",
    options: { a: "Cloud drives", b: "Vector databases", c: "CSV files", d: "Neural caches" },
    correct: "b"
  },
  {
    code: "LLM-69",
    question: "What happens when a user asks a query?",
    options: { a: "The model generates a random output", b: "The system retrieves similar chunks", c: "The model retrains", d: "The query is ignored" },
    correct: "b"
  },
  {
    code: "LLM-70",
    question: "What ensures factual accuracy in RAG-based answers?",
    options: { a: "Retrieval of verified context", b: "Longer prompts", c: "Bigger model parameters", d: "Removing embeddings" },
    correct: "a"
  },

  {
    code: "LLM-71",
    question: "What is the main role of Generative AI?",
    options: { a: "To classify existing data", b: "To create new content like text or images", c: "To sort databases", d: "To visualize charts" },
    correct: "b"
  },
  {
    code: "LLM-72",
    question: "What do embeddings represent?",
    options: { a: "Raw words", b: "Numerical meaning of text", c: "Sentences in plain form", d: "Database rows" },
    correct: "b"
  },
  {
    code: "LLM-73",
    question: "What does RAG combine to improve accuracy?",
    options: { a: "Retrieval and Generation", b: "Training and Validation", c: "Tokenization and Translation", d: "Fine-tuning and Adapters" },
    correct: "a"
  },
  {
    code: "LLM-74",
    question: "What improves LLM response quality through careful wording?",
    options: { a: "Tokenization", b: "Prompt engineering", c: "Memory caching", d: "Context expansion" },
    correct: "b"
  },
  {
    code: "LLM-75",
    question: "How can we visualize the LLM ecosystem overall?",
    options: { a: "Like a search engine", b: "Like a research assistant combining knowledge, memory, and expression", c: "Like a data filter", d: "Like a random generator" },
    correct: "b"
  },

  {
    code: "LLM-76",
    question: "What problem did the Transformer architecture primarily solve compared to RNNs?",
    options: { a: "Overfitting", b: "Difficulty handling long-range dependencies", c: "Inability to process images", d: "Slow GPU computation" },
    correct: "b"
  },
  {
    code: "LLM-77",
    question: "What are the two main components of a Transformer?",
    options: { a: "Encoder and Decoder", b: "Input and Output layers", c: "Tokens and Embeddings", d: "Query and Key" },
    correct: "a"
  },
  {
    code: "LLM-78",
    question: "Which part allows words to relate to every other word in a sequence?",
    options: { a: "Feed-forward network", b: "Self-attention mechanism", c: "Layer normalization", d: "Residual connection" },
    correct: "b"
  },
  {
    code: "LLM-79",
    question: "What is the purpose of positional encoding in Transformers?",
    options: { a: "Increase memory", b: "Identify token type", c: "Inject word order information", d: "Normalize activations" },
    correct: "c"
  },
  {
    code: "LLM-80",
    question: "Which models use only part of the Transformer?",
    options: { a: "GPT uses decoder, BERT uses encoder", b: "GPT uses encoder, BERT uses decoder", c: "Both use encoder-decoder", d: "Neither uses Transformer components" },
    correct: "a"
  },

  {
    code: "LLM-81",
    question: "Why is positional encoding necessary?",
    options: { a: "Makes training faster", b: "Introduces sequence order awareness", c: "Increases vocabulary size", d: "Replaces embeddings" },
    correct: "b"
  },
  {
    code: "LLM-82",
    question: "Which mathematical functions are used in positional encoding?",
    options: { a: "Logarithmic and exponential", b: "Sine and cosine", c: "Random noise", d: "Polynomial series" },
    correct: "b"
  },
  {
    code: "LLM-83",
    question: "What does the Query-Key-Value mechanism achieve?",
    options: { a: "Tokenization", b: "Attention scoring", c: "Sentence segmentation", d: "Embedding compression" },
    correct: "b"
  },
  {
    code: "LLM-84",
    question: "What is the role of multi-head attention?",
    options: { a: "Parallelizes multiple attention types", b: "Normalizes attention weights", c: "Increases vocabulary", d: "Limits dependencies" },
    correct: "a"
  },
  {
    code: "LLM-85",
    question: "What happens as more layers are stacked in a Transformer?",
    options: { a: "Model memorizes input", b: "Context understanding deepens", c: "Model loses generalization", d: "Embeddings are removed" },
    correct: "b"
  },

  {
    code: "LLM-86",
    question: "What is the primary purpose of tokenization?",
    options: { a: "Convert numbers to words", b: "Split text into units", c: "Add grammar", d: "Translate text" },
    correct: "b"
  },
  {
    code: "LLM-87",
    question: "Which tokenization technique is used in GPT models?",
    options: { a: "Word2Vec", b: "Byte Pair Encoding (BPE)", c: "Bag of Words", d: "N-gram models" },
    correct: "b"
  },
  {
    code: "LLM-88",
    question: "What do embeddings represent?",
    options: { a: "Frequency of words", b: "One-hot vectors", c: "Dense numerical meaning representations", d: "Parts of speech" },
    correct: "c"
  },
  {
    code: "LLM-89",
    question: "What is a key feature of contextual embeddings?",
    options: { a: "Same meaning for each word", b: "Different meanings based on context", c: "Random initialization", d: "Fixed values" },
    correct: "b"
  },
  {
    code: "LLM-90",
    question: "Why are embeddings essential for Transformers?",
    options: { a: "Reduce model size", b: "Represent text numerically", c: "Perform tokenization", d: "Store positional encodings" },
    correct: "b"
  },

  {
    code: "LLM-91",
    question: "What does Masked Language Modeling (MLM) train a model to do?",
    options: { a: "Predict the next sentence", b: "Predict missing words in a sentence", c: "Generate paragraphs", d: "Identify boundaries" },
    correct: "b"
  },
  {
    code: "LLM-92",
    question: "Which model uses MLM?",
    options: { a: "GPT", b: "BERT", c: "Claude", d: "Gemini" },
    correct: "b"
  },
  {
    code: "LLM-93",
    question: "What is the main objective of Next-Token Prediction (NTP)?",
    options: { a: "Reconstruct corrupted text", b: "Predict the next word", c: "Learn bidirectional context", d: "Remove rare tokens" },
    correct: "b"
  },
  {
    code: "LLM-94",
    question: "Which statement is correct about MLM and NTP?",
    options: { a: "Both are unidirectional", b: "Both used for translation", c: "MLM is bidirectional; NTP is unidirectional", d: "MLM uses audio" },
    correct: "c"
  },
  {
    code: "LLM-95",
    question: "What do these objectives help models learn?",
    options: { a: "Only vocabulary", b: "Grammar, semantics, reasoning", c: "Image patterns", d: "Data compression" },
    correct: "b"
  },

  {
    code: "LLM-96",
    question: "What problem does Instruction Tuning solve?",
    options: { a: "Low GPU utilization", b: "Models not following human intent", c: "Grammar mistakes", d: "Tokenization inefficiency" },
    correct: "b"
  },
  {
    code: "LLM-97",
    question: "What is the first stage in RLHF?",
    options: { a: "Reinforcement optimization", b: "Reward modeling", c: "Supervised fine-tuning", d: "Prompt engineering" },
    correct: "c"
  },
  {
    code: "LLM-98",
    question: "What does Reward Modeling do in RLHF?",
    options: { a: "Generates tokens", b: "Scores outputs based on human preference", c: "Reduces model size", d: "Translates tasks" },
    correct: "b"
  },
  {
    code: "LLM-99",
    question: "Which algorithm is commonly used in RLHF optimization?",
    options: { a: "SGD", b: "PPO", c: "AdamW", d: "Adagrad" },
    correct: "b"
  },
  {
    code: "LLM-100",
    question: "Why is RLHF important?",
    options: { a: "Increases vocabulary size", b: "Aligns models with human values and safety", c: "Reduces token count", d: "Compresses embeddings" },
    correct: "b"
  },
  {
    code: "LLM-101",
    question: "What is the goal of PEFT methods?",
    options: { a: "Reduce memory and training costs", b: "Increase number of parameters", c: "Replace embeddings", d: "Remove attention layers" },
    correct: "a"
  },
  {
    code: "LLM-102",
    question: "What does LoRA add to the Transformer?",
    options: { a: "Low-rank matrices in attention layers", b: "Extra encoders", c: "Tokenizers", d: "Sine-cosine encodings" },
    correct: "a"
  },
  {
    code: "LLM-103",
    question: "What do adapter layers do?",
    options: { a: "Store positional information", b: "Insert small trainable modules between layers", c: "Remove attention heads", d: "Merge embeddings" },
    correct: "b"
  },
  {
    code: "LLM-104",
    question: "Why is PEFT useful for domain-specific tasks?",
    options: { a: "It retrains the full model", b: "It allows small add-ons for specialized domains", c: "It reduces dataset size", d: "It disables context" },
    correct: "b"
  },
  {
    code: "LLM-105",
    question: "What happens to base model weights during PEFT?",
    options: { a: "They are frozen", b: "They are deleted", c: "They are reinitialized", d: "They double in size" },
    correct: "a"
  },

  {
    code: "LLM-106",
    question: "What is the purpose of quantization?",
    options: { a: "Increase accuracy", b: "Reduce precision for efficiency", c: "Add more layers", d: "Improve tokenization" },
    correct: "b"
  },
  {
    code: "LLM-107",
    question: "What does pruning remove from a model?",
    options: { a: "Important weights", b: "Redundant or less useful parameters", c: "Entire architecture", d: "Embeddings" },
    correct: "b"
  },
  {
    code: "LLM-108",
    question: "In knowledge distillation, what is trained?",
    options: { a: "Teacher model", b: "Reward model", c: "Student model", d: "Tokenizer" },
    correct: "c"
  },
  {
    code: "LLM-109",
    question: "Which is NOT a benefit of compression?",
    options: { a: "Faster inference", b: "Lower memory usage", c: "Improved token accuracy", d: "Easier deployment" },
    correct: "c"
  },
  {
    code: "LLM-110",
    question: "What do GPTQ and BitsAndBytes specialize in?",
    options: { a: "Quantization techniques", b: "Tokenization methods", c: "Reinforcement learning", d: "Data augmentation" },
    correct: "a"
  },

  {
    code: "LLM-111",
    question: "What defines how much text a model can 'see' at once?",
    options: { a: "Token size", b: "Context window", c: "Embedding dimension", d: "Batch size" },
    correct: "b"
  },
  {
    code: "LLM-112",
    question: "What challenge increases with longer context windows?",
    options: { a: "Training speed", b: "Quadratic computation growth", c: "Vocabulary mismatch", d: "Token duplication" },
    correct: "b"
  },
  {
    code: "LLM-113",
    question: "What is the purpose of memory tokens?",
    options: { a: "Increase dataset size", b: "Preserve key context over time", c: "Replace positional encoding", d: "Generate embeddings" },
    correct: "b"
  },
  {
    code: "LLM-114",
    question: "What technique processes text in overlapping chunks?",
    options: { a: "Layer normalization", b: "Sliding windows", c: "Token masking", d: "Random sampling" },
    correct: "b"
  },
  {
    code: "LLM-115",
    question: "Which models are optimized for long contexts?",
    options: { a: "AlexNet, ResNet", b: "Longformer, Claude, MPT", c: "Word2Vec, FastText", d: "BERT, LSTM" },
    correct: "b"
  },

  {
    code: "LLM-116",
    question: "What problem does RAG address in LLMs?",
    options: { a: "Training speed", b: "Forgetting factual knowledge", c: "Tokenization errors", d: "Small vocabulary" },
    correct: "b"
  },
  {
    code: "LLM-117",
    question: "What are the two steps of RAG?",
    options: { a: "Encode and Decode", b: "Retrieve and Generate", c: "Mask and Predict", d: "Rank and Train" },
    correct: "b"
  },
  {
    code: "LLM-118",
    question: "What kind of databases does RAG commonly use?",
    options: { a: "Relational databases", b: "Vector stores like FAISS or Pinecone", c: "SQL servers", d: "Graph databases only" },
    correct: "b"
  },
  {
    code: "LLM-119",
    question: "What improves retrieval precision in advanced RAG systems?",
    options: { a: "Sine encodings", b: "Re-ranking models", c: "Gradient descent", d: "Token caching" },
    correct: "b"
  },
  {
    code: "LLM-120",
    question: "What major advantage does RAG provide?",
    options: { a: "Dynamic knowledge integration", b: "Faster tokenization", c: "Model compression", d: "Parallel inference" },
    correct: "a"
  },

  {
    code: "LLM-121",
    question: "What does perplexity measure?",
    options: { a: "Memory usage", b: "Predictive confidence of the model", c: "Token diversity", d: "Output length" },
    correct: "b"
  },
  {
    code: "LLM-122",
    question: "Which metric evaluates translation or summarization quality?",
    options: { a: "ROUGE / BLEU", b: "Recall@K", c: "Cross-entropy", d: "Top-K accuracy" },
    correct: "a"
  },
  {
    code: "LLM-123",
    question: "What do semantic metrics like BERTScore measure?",
    options: { a: "Surface similarity", b: "Grammatical correctness", c: "Meaning similarity", d: "Response length" },
    correct: "c"
  },
  {
    code: "LLM-124",
    question: "Why is human feedback needed in LLM evaluation?",
    options: { a: "Metrics can’t judge helpfulness or safety", b: "It’s faster than automated scoring", c: "Models can’t compute loss otherwise", d: "It reduces perplexity directly" },
    correct: "a"
  },
  {
    code: "LLM-125",
    question: "What do benchmarks like MMLU and TruthfulQA test?",
    options: { a: "Hardware speed", b: "Reasoning and factual accuracy", c: "Model tokenization", d: "Memory length" },
    correct: "b"
  },

  {
    code: "LLM-126",
    question: "What is the root cause of bias in language models?",
    options: { a: "Model architecture", b: "Training data", c: "Hardware configuration", d: "Tokenization process" },
    correct: "b"
  },
  {
    code: "LLM-127",
    question: "What is a model doing when it 'hallucinates'?",
    options: { a: "Ignoring prompts", b: "Generating random noise", c: "Producing confident but false outputs", d: "Repeating earlier responses" },
    correct: "c"
  },
  {
    code: "LLM-128",
    question: "Which technique helps align AI behavior with human ethics?",
    options: { a: "Dropout regularization", b: "Reinforcement Learning from Human Feedback (RLHF)", c: "Batch normalization", d: "Token embedding" },
    correct: "b"
  },
  {
    code: "LLM-129",
    question: "What is the goal of ethical AI?",
    options: { a: "Eliminate humans from decision-making", b: "Make AI systems fair, transparent, and accountable", c: "Make models run faster", d: "Reduce compute costs" },
    correct: "b"
  },
  {
    code: "LLM-130",
    question: "Which example best shows bias?",
    options: { a: "Model repeats an answer", b: "Model assumes a nurse is female", c: "Model outputs a random number", d: "Model refuses all prompts" },
    correct: "b"
  },

  {
    code: "LLM-131",
    question: "What is the main goal of explainability in AI?",
    options: { a: "Improve response speed", b: "Understand how models make decisions", c: "Reduce data size", d: "Encrypt model weights" },
    correct: "b"
  },
  {
    code: "LLM-132",
    question: "What do attention maps reveal in LLMs?",
    options: { a: "Data sources", b: "Token relationships and focus patterns", c: "Model architecture layers", d: "Output length" },
    correct: "b"
  },
  {
    code: "LLM-133",
    question: "What does transparency focus on?",
    options: { a: "Speed optimization", b: "Disclosing training methods and data", c: "Adding more parameters", d: "Compressing embeddings" },
    correct: "b"
  },
  {
    code: "LLM-134",
    question: "Which tool helps visualize LLM internals?",
    options: { a: "TensorRT", b: "TransformerLens", c: "Hadoop", d: "GitHub Copilot" },
    correct: "b"
  },
  {
    code: "LLM-135",
    question: "What is the broader purpose of transparency?",
    options: { a: "Increasing token count", b: "Earning user trust through clarity", c: "Reducing cost of training", d: "Simplifying syntax" },
    correct: "b"
  },

  {
    code: "LLM-136",
    question: "What does alignment in AI refer to?",
    options: { a: "Matching model speed with servers", b: "Ensuring model behavior fits human values", c: "Increasing dataset size", d: "Improving grammar in outputs" },
    correct: "b"
  },
  {
    code: "LLM-137",
    question: "What are guardrails in LLMs?",
    options: { a: "Memory optimizers", b: "Content filters and safety systems", c: "Tokenizers", d: "Prompt expanders" },
    correct: "b"
  },
  {
    code: "LLM-138",
    question: "What does RLHF stand for?",
    options: { a: "Reinforcement Learning from Human Feedback", b: "Randomized Learning for High Fidelity", c: "Regularized Language Handling Framework", d: "Reinforced Linear Hyper Function" },
    correct: "a"
  },
  {
    code: "LLM-139",
    question: "What does Constitutional AI add to alignment?",
    options: { a: "Random sampling", b: "A written ethical framework for self-review", c: "Faster computation", d: "More data sources" },
    correct: "b"
  },
  {
    code: "LLM-140",
    question: "Why is alignment necessary?",
    options: { a: "To avoid biased or harmful content", b: "To reduce latency", c: "To save storage", d: "To automate moderation" },
    correct: "a"
  },

  {
    code: "LLM-141",
    question: "What are adversarial prompts designed to do?",
    options: { a: "Improve model accuracy", b: "Trick models into breaking safety rules", c: "Reduce training time", d: "Increase token diversity" },
    correct: "b"
  },
  {
    code: "LLM-142",
    question: "What is a 'jailbreak'?",
    options: { a: "A method for debugging", b: "A prompt that bypasses safety filters", c: "A dataset cleaning technique", d: "A loss reduction step" },
    correct: "b"
  },
  {
    code: "LLM-143",
    question: "Which defense helps resist adversarial prompts?",
    options: { a: "Adversarial training", b: "Gradient clipping", c: "Token shuffling", d: "Loss scaling" },
    correct: "a"
  },
  {
    code: "LLM-144",
    question: "What is 'red teaming'?",
    options: { a: "Competitive coding", b: "Intentionally attacking a system to test vulnerabilities", c: "Visualizing embeddings", d: "Filtering datasets" },
    correct: "b"
  },
  {
    code: "LLM-145",
    question: "What is the goal of robust AI against jailbreaks?",
    options: { a: "To refuse all prompts", b: "To stay ethical while being helpful", c: "To produce longer outputs", d: "To detect all slang words" },
    correct: "b"
  },

  {
    code: "LLM-146",
    question: "What is the core idea of Responsible AI?",
    options: { a: "Maximizing profit", b: "Building AI that aligns with human values", c: "Speeding up model training", d: "Making larger networks" },
    correct: "b"
  },
  {
    code: "LLM-147",
    question: "What do Model Cards provide?",
    options: { a: "GPU utilization logs", b: "Documentation of data and training details", c: "Compression metrics", d: "Token distribution statistics" },
    correct: "b"
  },
  {
    code: "LLM-148",
    question: "Which region’s law classifies AI systems by risk?",
    options: { a: "United States", b: "European Union", c: "Japan", d: "Australia" },
    correct: "b"
  },
  {
    code: "LLM-149",
    question: "What does accountability in AI mean?",
    options: { a: "Tracking hardware usage", b: "Knowing who is responsible for AI decisions", c: "Limiting response length", d: "Encrypting user data" },
    correct: "b"
  },
  {
    code: "LLM-150",
    question: "What sustainability goal does Responsible AI promote?",
    options: { a: "Higher GPU load", b: "Reducing carbon footprint of AI", c: "More data collection", d: "Scaling models infinitely" },
    correct: "b"
  },
  {
    code: "LLM-151",
    question: "What makes multi-modal models different from traditional models?",
    options: { a: "They use more layers", b: "They process multiple data types like text and images", c: "They only handle text", d: "They run on mobile only" },
    correct: "b"
  },
  {
    code: "LLM-152",
    question: "Which model first aligned text and images effectively?",
    options: { a: "GPT-3", b: "CLIP", c: "Whisper", d: "PaLM" },
    correct: "b"
  },
  {
    code: "LLM-153",
    question: "What is the purpose of the embedding space in CLIP?",
    options: { a: "To store raw images", b: "To align visual and textual concepts", c: "To reduce file size", d: "To encode sound" },
    correct: "b"
  },
  {
    code: "LLM-154",
    question: "Which model can understand both text and vision?",
    options: { a: "GPT-4V", b: "VALL-E", c: "DALL·E", d: "AudioLM" },
    correct: "a"
  },
  {
    code: "LLM-155",
    question: "What real-world benefit do multi-modal models provide?",
    options: { a: "Translate faster", b: "Understand content across text, sound, and vision", c: "Reduce bias", d: "Compress data" },
    correct: "b"
  },

  {
    code: "LLM-156",
    question: "What is the main goal of Vision-Language Models (VLMs)?",
    options: { a: "Faster computation", b: "Linking visual and textual understanding", c: "Generating random noise", d: "Compressing images" },
    correct: "b"
  },
  {
    code: "LLM-157",
    question: "What does CLIP use for learning associations?",
    options: { a: "Image–text pairs", b: "Video frames", c: "Audio clips", d: "Random tokens" },
    correct: "a"
  },
  {
    code: "LLM-158",
    question: "What extra feature does BLIP add over CLIP?",
    options: { a: "Generative capabilities", b: "Faster embeddings", c: "Better compression", d: "Audio synthesis" },
    correct: "a"
  },
  {
    code: "LLM-159",
    question: "What makes Flamingo unique?",
    options: { a: "It can process sequences of images and text", b: "It works only on audio", c: "It ignores context", d: "It’s text-only" },
    correct: "a"
  },
  {
    code: "LLM-160",
    question: "What key concept unites all these models?",
    options: { a: "Vision-language alignment", b: "Reinforcement learning", c: "Voice synthesis", d: "Token prediction" },
    correct: "a"
  },

  {
    code: "LLM-161",
    question: "What is Whisper primarily used for?",
    options: { a: "Generating text", b: "Speech recognition and translation", c: "Image labeling", d: "Music generation" },
    correct: "b"
  },
  {
    code: "LLM-162",
    question: "What can AudioLM do after hearing part of a melody?",
    options: { a: "Identify the singer", b: "Generate realistic continuations", c: "Translate lyrics", d: "Detect language" },
    correct: "b"
  },
  {
    code: "LLM-163",
    question: "What does TTS stand for?",
    options: { a: "Token Training System", b: "Text-to-Speech", c: "Transfer Time System", d: "Transcription Tracking Service" },
    correct: "b"
  },
  {
    code: "LLM-164",
    question: "What’s a major ethical issue with voice synthesis?",
    options: { a: "Voice cloning misuse", b: "Slow processing", c: "Limited training data", d: "Accent mismatch" },
    correct: "a"
  },
  {
    code: "LLM-165",
    question: "Why are speech models important for accessibility?",
    options: { a: "They reduce network usage", b: "They enable voice interaction and transcription", c: "They generate faster replies", d: "They shorten text" },
    correct: "b"
  },

  {
    code: "LLM-166",
    question: "What do diffusion models do?",
    options: { a: "Add noise to images", b: "Transform random noise into structured images", c: "Compress data", d: "Predict next words" },
    correct: "b"
  },
  {
    code: "LLM-167",
    question: "Which of these is a diffusion-based system?",
    options: { a: "GPT-3", b: "DALL·E 2", c: "PaLM", d: "Whisper" },
    correct: "b"
  },
  {
    code: "LLM-168",
    question: "What distinguishes diffusion models from GANs?",
    options: { a: "They work by denoising instead of adversarial training", b: "They need less data", c: "They are unsupervised", d: "They are text-only" },
    correct: "a"
  },
  {
    code: "LLM-169",
    question: "What is ControlNet used for?",
    options: { a: "Faster model inference", b: "Guiding diffusion models with structure inputs", c: "Generating text", d: "Compressing embeddings" },
    correct: "b"
  },
  {
    code: "LLM-170",
    question: "Why are diffusion models popular in art and design?",
    options: { a: "They reduce cost", b: "They allow creative, controllable image synthesis", c: "They only use text", d: "They require small data" },
    correct: "b"
  },

  {
    code: "LLM-171",
    question: "What extends diffusion models to video generation?",
    options: { a: "Frame prediction across time", b: "Token compression", c: "Multi-GPU rendering", d: "Image captioning" },
    correct: "a"
  },
  {
    code: "LLM-172",
    question: "Which of the following tools generates videos from text?",
    options: { a: "Whisper", b: "Runway Gen-2", c: "CLIP", d: "Tacotron" },
    correct: "b"
  },
  {
    code: "LLM-173",
    question: "What technology allows natural language video editing?",
    options: { a: "Rule-based filters", b: "AI video editors like Descript and Synthesia", c: "Manual tagging", d: "Keyword search" },
    correct: "b"
  },
  {
    code: "LLM-174",
    question: "Why is AI video generation revolutionary for creators?",
    options: { a: "It automates motion capture", b: "It allows creation without cameras", c: "It increases compression", d: "It limits creativity" },
    correct: "b"
  },
  {
    code: "LLM-175",
    question: "What does AI video generation represent for AI evolution?",
    options: { a: "End of image models", b: "Multi-modal intelligence in motion", c: "Limited creativity", d: "Static generation" },
    correct: "b"
  },

  {
    code: "LLM-176",
    question: "What is cross-modal reasoning in AI?",
    options: { a: "The ability to translate between languages", b: "The ability to reason across text, image, audio, and video", c: "The process of model fine-tuning", d: "The technique for compressing neural networks" },
    correct: "b"
  },
  {
    code: "LLM-177",
    question: "Which model introduced the idea of cross-modal reasoning?",
    options: { a: "BERT", b: "GPT-2", c: "Flamingo", d: "RoBERTa" },
    correct: "c"
  },
  {
    code: "LLM-178",
    question: "What is a real-world benefit of cross-modal models in e-commerce?",
    options: { a: "Detecting mismatched product images and descriptions", b: "Compressing model weights", c: "Predicting customer spending habits", d: "Translating product names" },
    correct: "a"
  },
  {
    code: "LLM-179",
    question: "Why were traditional models limited compared to modern multimodal systems?",
    options: { a: "They used fewer GPUs", b: "They could only handle a single data type", c: "They didn’t use neural networks", d: "They had infinite memory" },
    correct: "b"
  },
  {
    code: "LLM-180",
    question: "Which of these tasks demonstrates cross-modal reasoning?",
    options: { a: "Predicting the next word", b: "Recognizing speech", c: "Analyzing an image and describing it in text", d: "Sorting documents alphabetically" },
    correct: "c"
  },

  {
    code: "LLM-181",
    question: "What distinguishes AI agents from traditional LLMs?",
    options: { a: "They use simpler architectures", b: "They can plan and use tools to act", c: "They generate longer text", d: "They are only trained on code" },
    correct: "b"
  },
  {
    code: "LLM-182",
    question: "Which feature allows LLMs to call APIs and execute actions?",
    options: { a: "LoRA", b: "Function Calling", c: "RLHF", d: "Quantization" },
    correct: "b"
  },
  {
    code: "LLM-183",
    question: "Which framework supports tool-using AI agents?",
    options: { a: "LangChain", b: "NumPy", c: "TensorFlow", d: "RAG" },
    correct: "a"
  },
  {
    code: "LLM-184",
    question: "What makes AI agents similar to humans in task execution?",
    options: { a: "Random guessing", b: "Predefined responses", c: "Planning, memory, and action loops", d: "Short-term recall only" },
    correct: "c"
  },
  {
    code: "LLM-185",
    question: "Which of the following is a real-world example of an AI agent?",
    options: { a: "A basic spell checker", b: "A chatbot that only repeats prompts", c: "A travel assistant that books flights using APIs", d: "A static FAQ page" },
    correct: "c"
  },

  {
    code: "LLM-186",
    question: "Why is function calling integrated with LLMs?",
    options: { a: "To improve image generation", b: "To fetch real-time external data", c: "To shorten context windows", d: "To compress model weights" },
    correct: "b"
  },
  {
    code: "LLM-187",
    question: "What is the function call for fetching weather data in the example?",
    options: { a: "get_temp(city='Delhi')", b: "fetch_data(city='Delhi')", c: "get_weather(city='Delhi')", d: "weather_now('Delhi')" },
    correct: "c"
  },
  {
    code: "LLM-188",
    question: "What benefit does API access provide to LLLMs?",
    options: { a: "Reduced memory usage", b: "More accurate, grounded responses", c: "Faster tokenization", d: "Better embeddings" },
    correct: "b"
  },
  {
    code: "LLM-189",
    question: "Which of the following uses function calling?",
    options: { a: "Retrieving patient data for a medical assistant", b: "Creating embeddings", c: "Pruning model layers", d: "Encoding positions" },
    correct: "a"
  },
  {
    code: "LLM-190",
    question: "Function calling helps models overcome which limitation?",
    options: { a: "Context length", b: "Hallucination and outdated knowledge", c: "Model size", d: "Lack of syntax understanding" },
    correct: "b"
  },

  {
    code: "LLM-191",
    question: "What are the three core abilities of an AI agent?",
    options: { a: "Embedding, decoding, and quantizing", b: "Planning, memory, and reasoning", c: "Translation, tokenization, and summarization", d: "Fine-tuning, inference, and scaling" },
    correct: "b"
  },
  {
    code: "LLM-192",
    question: "Which framework supports working memory and reasoning?",
    options: { a: "NumPy", b: "BabyAGI", c: "TensorFlow", d: "AutoGPT" },
    correct: "b"
  },
  {
    code: "LLM-193",
    question: "What is the purpose of planning in AI agents?",
    options: { a: "To compress data", b: "To divide large goals into smaller actions", c: "To forget previous context", d: "To tokenize input" },
    correct: "b"
  },
  {
    code: "LLM-194",
    question: "What does memory allow in agents?",
    options: { a: "Retaining context from earlier steps", b: "Reducing response length", c: "Resetting every prompt", d: "Increasing hallucination" },
    correct: "a"
  },
  {
    code: "LLM-195",
    question: "Multi-step reasoning is crucial for which type of task?",
    options: { a: "Short math problems", b: "Codebase creation or report generation", c: "Image captioning", d: "Tokenization" },
    correct: "b"
  },

  {
    code: "LLM-196",
    question: "What is the key innovation of AutoGPT and BabyAGI?",
    options: { a: "Token compression", b: "Giving LLMs autonomy", c: "Better embeddings", d: "Fine-tuning datasets" },
    correct: "b"
  },
  {
    code: "LLM-197",
    question: "What can AutoGPT do with a research goal?",
    options: { a: "Generate random outputs", b: "Plan, search, analyze, and report", c: "Only answer trivia", d: "Execute single commands only" },
    correct: "b"
  },
  {
    code: "LLM-198",
    question: "What capability allows such agents to stay aligned?",
    options: { a: "Self-correction and memory recall", b: "Quantization", c: "Token merging", d: "Layer pruning" },
    correct: "a"
  },
  {
    code: "LLM-199",
    question: "Why are these frameworks considered experimental?",
    options: { a: "They lack neural networks", b: "Their reliability and ethics are still developing", c: "They only handle images", d: "They don’t support planning" },
    correct: "b"
  },
  {
    code: "LLM-200",
    question: "Which domain is NOT mentioned as a potential use case?",
    options: { a: "Research", b: "Coding", c: "Marketing", d: "Gaming physics engines" },
    correct: "d"
  },
  {
    code: "LLM-201",
    question: "What is the main concept behind multi-agent systems?",
    options: { a: "A single model performing all tasks", b: "Multiple specialized agents collaborating", c: "Using smaller tokens", d: "Faster embedding generation" },
    correct: "b"
  },
  {
    code: "LLM-202",
    question: "The orchestrator in such a system acts like what?",
    options: { a: "A debugger", b: "A project manager", c: "A neural layer", d: "A tokenizer" },
    correct: "b"
  },
  {
    code: "LLM-203",
    question: "Which of these tools supports multi-agent orchestration?",
    options: { a: "CrewAI", b: "LoRA", c: "PyTorch", d: "FAISS" },
    correct: "a"
  },
  {
    code: "LLM-204",
    question: "What analogy describes multi-agent collaboration?",
    options: { a: "A library", b: "A company with specialized employees", c: "A random forest", d: "A neural tangle" },
    correct: "b"
  },
  {
    code: "LLM-205",
    question: "In customer support, what role can an agent play?",
    options: { a: "Escalating queries to humans when needed", b: "Only storing chat logs", c: "Deleting conversations", d: "Blocking new queries" },
    correct: "a"
  },

  {
    code: "LLM-206",
    question: "Which of the following is NOT a major category of LLM applications?",
    options: { a: "Chatbots", b: "Copilots", c: "Workflow automation", d: "Pruning" },
    correct: "d"
  },
  {
    code: "LLM-207",
    question: "What defines a Copilot?",
    options: { a: "A model trained on legal data", b: "An intelligent assistant integrated into software tools", c: "A chatbot without APIs", d: "A translation model" },
    correct: "b"
  },
  {
    code: "LLM-208",
    question: "What platform can integrate LLMs for workflow automation?",
    options: { a: "Zapier", b: "Photoshop", c: "PyTorch", d: "NumPy" },
    correct: "a"
  },
  {
    code: "LLM-209",
    question: "Which of the following best describes a workflow automation example?",
    options: { a: "Grammar correction", b: "HR bot drafting offer letters and emails", c: "Text translation", d: "Sentiment analysis" },
    correct: "b"
  },
  {
    code: "LLM-210",
    question: "What is the main outcome of integrating LLMs into workflows?",
    options: { a: "Reduced GPU cost", b: "Increased model size", c: "Higher efficiency and reduced human workload", d: "Fewer user queries" },
    correct: "c"
  },

  {
    code: "LLM-211",
    question: "Why build domain-specific AI assistants?",
    options: { a: "To handle multiple domains equally", b: "To achieve precision in specialized areas", c: "To train models faster", d: "To reduce API costs" },
    correct: "b"
  },
  {
    code: "LLM-212",
    question: "What is an example of a domain-specific assistant?",
    options: { a: "A weather chatbot", b: "LegalAI trained on Indian Contract Law", c: "General-purpose translation model", d: "Grammar corrector" },
    correct: "b"
  },
  {
    code: "LLM-213",
    question: "Which technique enables efficient fine-tuning for domains?",
    options: { a: "LoRA", b: "Pruning", c: "Quantization", d: "Masking" },
    correct: "a"
  },
  {
    code: "LLM-214",
    question: "What ensures assistants stay updated with fresh knowledge?",
    options: { a: "Static datasets", b: "Retrieval-Augmented Generation (RAG)", c: "Pruned layers", d: "Token merging" },
    correct: "b"
  },
  {
    code: "LLM-215",
    question: "What makes domain assistants enterprise-ready?",
    options: { a: "Random response generation", b: "Focused data, PEFT tuning, and safety layers", c: "Manual curation of all outputs", d: "No fine-tuning" },
    correct: "b"
  },

  {
    code: "LLM-216",
    question: "What is the main purpose of model evaluation?",
    options: { a: "Speed optimization", b: "Measuring performance, fairness, and reliability", c: "Increasing model size", d: "Reducing embeddings" },
    correct: "b"
  },
  {
    code: "LLM-217",
    question: "What is “red-teaming”?",
    options: { a: "Using GPUs efficiently", b: "Stress-testing models with adversarial prompts", c: "Compressing large models", d: "Training multiple agents" },
    correct: "b"
  },
  {
    code: "LLM-218",
    question: "Which framework helps deploy models as web services?",
    options: { a: "Gradio", b: "NumPy", c: "LoRA", d: "BERT" },
    correct: "a"
  },
  {
    code: "LLM-219",
    question: "What is NOT part of safe deployment?",
    options: { a: "Rate limiting", b: "Logging", c: "Content moderation", d: "Token pruning" },
    correct: "d"
  },
  {
    code: "LLM-220",
    question: "What does ethical deployment ensure?",
    options: { a: "Model efficiency only", b: "Technical and responsible behavior", c: "Shorter latency", d: "Larger datasets" },
    correct: "b"
  },

  {
    code: "LLM-221",
    question: "What remains a major research challenge in AI?",
    options: { a: "Longer tokenization", b: "Reasoning beyond pattern recognition", c: "Static dataset training", d: "GPU temperature control" },
    correct: "b"
  },
  {
    code: "LLM-222",
    question: "What are modular LLMs designed to do?",
    options: { a: "Split roles across specialized neural components", b: "Reduce context windows", c: "Encode positions", d: "Store embeddings" },
    correct: "a"
  },
  {
    code: "LLM-223",
    question: "What is a focus of energy-efficient AI research?",
    options: { a: "Local, low-resource models", b: "Expanding GPU clusters", c: "Replacing attention layers", d: "Using only text data" },
    correct: "a"
  },
  {
    code: "LLM-224",
    question: "What is the goal of alignment research?",
    options: { a: "Compressing weights", b: "Ensuring AI reflects human intent and values", c: "Tokenizing faster", d: "Scaling datasets infinitely" },
    correct: "b"
  },
  {
    code: "LLM-225",
    question: "The future of AI research aims for systems that are:",
    options: { a: "Isolated and static", b: "Self-correcting, collaborative, and ethical", c: "GPU-heavy and slow", d: "Unsupervised and unsafe" },
    correct: "b"
  }

];

function renderAllQuestions() {
  const container = $("#quiz-container");
  container.empty();

  questions.forEach(q => {
    let html = `
      <div class="question" data-code="${q.code}" data-correct="${q.correct}">
        <p><b>${q.code}</b>: ${q.question}</p>

        <button class="option" data-answer="a">a) ${q.options.a}</button>
        <button class="option" data-answer="b">b) ${q.options.b}</button>
        <button class="option" data-answer="c">c) ${q.options.c}</button>
        <button class="option" data-answer="d">d) ${q.options.d}</button>

        <div class="answer-display"></div>
      </div>
    `;
    container.append(html);
  });
}




$(document).on("click", ".option", function () {

  const btn = $(this);
  const qDiv = btn.closest(".question");

  const clicked = btn.data("answer");
  const correct = qDiv.data("correct");
  const code = qDiv.data("code");

  qDiv.find(".option").addClass("disabled");

  
  let scoreText = "";
  if(clicked===correct){
    scoreText = `(${code}, +20)`;
  }
  else{
    const correctOptionText = qDiv.find(`[data-answer='${correct}']`).text();
    scoreText = `(${code}, -5) | Correct answer: ${correctOptionText}`;
  }

  qDiv.find(".answer-display").text(scoreText);
});


$(document).ready(function () {
  renderAllQuestions();
});
