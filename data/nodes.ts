// ─────────────────────────────────────────────────────────────
//  NthLevelAI — Concept Node Data
//
//  This file is the single source of truth for all AI concepts.
//  Adding a new node here automatically creates:
//    • A page at /topic/[id]
//    • Entries in the home concept grid
//    • Entries in the tier page
//    • All parent↔child connections
//
//  To add a new concept, append a new ConceptNode object to NODES.
// ─────────────────────────────────────────────────────────────

export interface DepthLevel {
  label: string;       // Tab label, e.g. "🧒 Simple"
  content: string;     // HTML content string
}

export interface ConceptNode {
  id: string;          // URL-safe slug, e.g. "gradient-descent"
  title: string;
  subtitle: string;
  tier: number;        // 0–5
  icon: string;        // Emoji
  children: string[];  // IDs of child concepts (zoom-in targets)
  related: string[];   // IDs of laterally related concepts
  prereqs: string[];   // IDs of prerequisite concepts
  depths: DepthLevel[];
}

export const NODES: ConceptNode[] = [
  {
    id: "ai",
    title: "What is AI?",
    subtitle: "The big picture of Artificial Intelligence",
    tier: 0,
    icon: "🤖",
    children: ["ml", "rule-based", "data"],
    related: [],
    prereqs: [],
    depths: [
      {
        label: "🧒 Simple",
        content: `<p>AI stands for <strong>Artificial Intelligence</strong>. It means making computers act smart — like they can think, learn, and make decisions on their own.</p>
<div class="analogy">🐶 Think of it like teaching a dog tricks. You show it what to do, reward it when it gets it right, and it learns! Computers can learn the same way — from lots and lots of examples.</div>
<p>AI is already in your life: face unlock on your phone, opponents in video games that get harder, and music apps that know what songs you like.</p>`,
      },
      {
        label: "📘 Explained",
        content: `<p>Artificial Intelligence is a branch of computer science focused on building systems that can perform tasks normally requiring human intelligence — recognizing images, understanding language, making decisions.</p>
<p>AI isn't one thing — it's an umbrella term covering <strong>Machine Learning</strong>, <strong>Natural Language Processing</strong>, <strong>Computer Vision</strong>, <strong>Robotics</strong>, and more.</p>
<div class="analogy">🔭 Key distinction: Traditional software follows explicit rules ("if X then do Y"). AI systems <em>learn their own rules</em> from data.</div>`,
      },
      {
        label: "⚡ Deep",
        content: `<p>AI is formally the study of <strong>rational agents</strong> — systems that perceive their environment and take actions to maximize a performance measure (Russell & Norvig). This separates AI into four quadrants: systems that think/act humanly vs. rationally.</p>
<p>Modern AI is dominated by the <strong>connectionist paradigm</strong> (neural networks learning distributed representations) over the earlier <strong>symbolic AI</strong> paradigm (hand-crafted knowledge graphs and rule engines).</p>
<pre><code>// Symbolic AI (old approach)
if (animal.has_fur && animal.says_meow) return "cat";

// Modern ML — learned from data
model.predict(animal_features);</code></pre>`,
      },
    ],
  },
  {
    id: "ml",
    title: "Machine Learning",
    subtitle: "Teaching computers through experience",
    tier: 1,
    icon: "📊",
    children: ["supervised", "unsupervised", "neural-net"],
    related: ["data", "rule-based"],
    prereqs: ["ai"],
    depths: [
      {
        label: "🧒 Simple",
        content: `<p>Machine Learning is a way to teach computers by showing them lots of examples — instead of writing every single rule by hand.</p>
<div class="analogy">📸 Imagine you want a computer to tell cats from dogs. Instead of describing every cat detail, you show it 10,000 cat photos and 10,000 dog photos. It figures out the difference by itself!</div>`,
      },
      {
        label: "📘 Explained",
        content: `<p>Machine Learning (ML) is a subset of AI where systems improve their performance on tasks through <strong>experience</strong> — without being explicitly programmed for each rule.</p>
<p>Three main types: <strong>Supervised</strong> (learn from labeled examples), <strong>Unsupervised</strong> (find hidden patterns), and <strong>Reinforcement Learning</strong> (learn by trial and reward).</p>
<div class="analogy">📊 The ML workflow: collect data → choose a model → train → evaluate → deploy</div>`,
      },
      {
        label: "⚡ Deep",
        content: `<p>Formally, ML is the study of algorithms that improve through experience. Tom Mitchell's definition: <em>"A computer program learns from experience E with respect to task T and performance measure P, if its performance improves with E."</em></p>
<p>The central tension: the <strong>bias-variance tradeoff</strong>. Simple models underfit (high bias). Complex models overfit (high variance). Regularization, cross-validation, and ensembles navigate this.</p>
<pre><code>from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score

model = LogisticRegression()
scores = cross_val_score(model, X, y, cv=5)
print(f"Accuracy: {scores.mean():.2f} ± {scores.std():.2f}")</code></pre>`,
      },
    ],
  },
  {
    id: "rule-based",
    title: "Rule-Based AI",
    subtitle: "Logic built by human experts",
    tier: 1,
    icon: "📋",
    children: [],
    related: ["ml", "ai"],
    prereqs: ["ai"],
    depths: [
      {
        label: "🧒 Simple",
        content: `<p>Rule-based AI follows instructions that humans wrote. Like a recipe — if the traffic light is red, stop. If it's green, go. No learning, just rules!</p>
<div class="analogy">🎮 Video game enemies that always run toward you are rule-based: "IF player is visible THEN move toward player."</div>`,
      },
      {
        label: "📘 Explained",
        content: `<p>Rule-based systems use explicitly coded if-then logic — expert systems, decision trees, knowledge graphs. They're predictable, transparent, and great for well-defined problems.</p>
<p>Limitation: rules must be written manually, so they don't scale to complex or ambiguous situations. They dominated AI from the 1960s–80s before ML took over.</p>`,
      },
      {
        label: "⚡ Deep",
        content: `<p>Early expert systems like MYCIN (1970s medical diagnosis) showed both the power and limits: they encoded expert knowledge formally but required thousands of hand-crafted rules, struggled with uncertainty, and couldn't generalize beyond their domain.</p>
<p>Modern hybrid systems combine rule-based constraints with ML — e.g., a neural network for perception feeding into a rule-based planner for decisions (used in autonomous vehicles).</p>`,
      },
    ],
  },
  {
    id: "data",
    title: "Training Data",
    subtitle: "The fuel that powers AI",
    tier: 1,
    icon: "🗄️",
    children: ["overfitting"],
    related: ["ml", "supervised"],
    prereqs: ["ai"],
    depths: [
      {
        label: "🧒 Simple",
        content: `<p>Data is the examples you use to teach an AI. Just like you learned to read by seeing thousands of words, AI learns from millions of examples.</p>
<div class="analogy">🍎 To teach an AI what an apple looks like, you need lots of apple pictures — red ones, green ones, big ones, small ones. The more the better!</div>`,
      },
      {
        label: "📘 Explained",
        content: `<p>Training data is the dataset used to fit a model's parameters. Its <strong>quantity</strong>, <strong>quality</strong>, and <strong>diversity</strong> are the biggest determinants of model performance.</p>
<p>Key concerns: <strong>bias</strong> (if training faces are 90% one ethnicity, the model fails on others), <strong>noise</strong> (mislabeled examples), and <strong>data leakage</strong> (test data influencing training).</p>`,
      },
      {
        label: "⚡ Deep",
        content: `<p>PAC learning theory formalizes the data-capacity relationship: given a hypothesis class with VC dimension d, you need O(d/ε) samples to learn an ε-accurate model with high probability.</p>
<p>Modern LLMs demonstrate that <strong>scaling laws</strong> hold: loss decreases as a power law with data, compute, and parameters. Chinchilla optimal: ~20 tokens per parameter.</p>`,
      },
    ],
  },
  {
    id: "supervised",
    title: "Supervised Learning",
    subtitle: "Learning with labeled examples",
    tier: 2,
    icon: "✏️",
    children: ["gradient-descent", "loss-fn"],
    related: ["unsupervised", "data"],
    prereqs: ["ml"],
    depths: [
      {
        label: "🧒 Simple",
        content: `<p>Supervised learning is like learning with a teacher. The teacher shows you the problems AND the correct answers. The computer studies all these examples to find the pattern.</p>
<div class="analogy">📝 Like practicing math with an answer key — you do 100 problems and check each one. Over time, you learn the rules.</div>`,
      },
      {
        label: "📘 Explained",
        content: `<p>In supervised learning, you train on input-output pairs (X, y). The model learns a function f(X)→y by minimizing a <strong>loss function</strong> that measures prediction error.</p>
<p>Two main types: <strong>Classification</strong> (predict a category: spam/not spam) and <strong>Regression</strong> (predict a number: house price).</p>
<pre><code>from sklearn.ensemble import RandomForestClassifier
model = RandomForestClassifier()
model.fit(X_train, y_train)
accuracy = model.score(X_test, y_test)</code></pre>`,
      },
      {
        label: "⚡ Deep",
        content: `<p>Supervised learning is empirical risk minimization: find f* = argmin E[L(f(x), y)] over a function class F. The generalization gap between training and test risk is bounded by complexity measures like VC dimension or Rademacher complexity.</p>
<p>Key open question: the double-descent phenomenon — test error can decrease again after the interpolation threshold, challenging classical bias-variance intuition.</p>`,
      },
    ],
  },
  {
    id: "unsupervised",
    title: "Unsupervised Learning",
    subtitle: "Finding hidden patterns without labels",
    tier: 2,
    icon: "🧩",
    children: [],
    related: ["supervised", "neural-net"],
    prereqs: ["ml"],
    depths: [
      {
        label: "🧒 Simple",
        content: `<p>Unsupervised learning is like sorting a pile of mixed toys without being told the categories. The AI finds its own groups!</p>
<div class="analogy">🧩 Give a robot 1,000 shapes. It notices "these all have 4 sides" and "these are all round" — without anyone teaching the categories first.</div>`,
      },
      {
        label: "📘 Explained",
        content: `<p>Unsupervised learning finds patterns in unlabeled data. Main techniques: <strong>Clustering</strong> (group similar items — k-means, DBSCAN), <strong>Dimensionality Reduction</strong> (compress data — PCA, UMAP), and <strong>Generative Models</strong> (learn to produce new data).</p>
<p>Harder to evaluate than supervised learning — there's no ground truth to compare against.</p>`,
      },
      {
        label: "⚡ Deep",
        content: `<p>Unsupervised learning estimates the data distribution p(x). This connects to information theory: learning efficient representations equals finding good compression (minimum description length).</p>
<p>Modern self-supervised learning (BERT, SimCLR, MAE) blurs the boundary — it uses data structure itself as supervision, achieving supervised-level performance without human labels.</p>`,
      },
    ],
  },
  {
    id: "neural-net",
    title: "Neural Networks",
    subtitle: "Brain-inspired learning machines",
    tier: 2,
    icon: "🧠",
    children: ["backprop", "transformer"],
    related: ["gradient-descent", "supervised"],
    prereqs: ["ml"],
    depths: [
      {
        label: "🧒 Simple",
        content: `<p>A neural network is loosely inspired by the human brain. It's made of lots of tiny "neurons" connected together, passing signals back and forth until they reach an answer.</p>
<div class="analogy">🧠 Imagine a game of telephone with 1,000 people. A message goes in one end, gets changed along the way, and the final message is the AI's answer!</div>`,
      },
      {
        label: "📘 Explained",
        content: `<p>A neural network is stacked layers of perceptrons. Each neuron computes: <code>output = activation(weights · inputs + bias)</code>. It learns by adjusting weights to minimize a loss function via backpropagation.</p>
<p>Key architectures: <strong>MLP</strong> (fully connected), <strong>CNN</strong> (images), <strong>RNN/LSTM</strong> (sequences), <strong>Transformer</strong> (attention-based).</p>
<pre><code>import torch.nn as nn
model = nn.Sequential(
  nn.Linear(784, 256), nn.ReLU(),
  nn.Linear(256, 10),  nn.Softmax(dim=1)
)</code></pre>`,
      },
      {
        label: "⚡ Deep",
        content: `<p>The Universal Approximation Theorem: a 2-layer network with enough neurons approximates any continuous function — but says nothing about efficiency or how many neurons "enough" is.</p>
<p>Deep networks exploit <strong>compositional structure</strong>: pixels→edges→parts→objects. Each layer learns increasingly abstract representations. Strongly supported empirically, not yet proven theoretically.</p>`,
      },
    ],
  },
  {
    id: "gradient-descent",
    title: "Gradient Descent",
    subtitle: "How a model finds the right answer",
    tier: 3,
    icon: "⛰️",
    children: [],
    related: ["backprop", "loss-fn"],
    prereqs: ["supervised"],
    depths: [
      {
        label: "🧒 Simple",
        content: `<p>Imagine you're blindfolded on a hilly landscape trying to find the lowest valley. You feel the slope and take one small step downhill. Repeat thousands of times — you'll get there!</p>
<div class="analogy">⛰️ That's gradient descent. The "hill" is the model's error. Going downhill = reducing mistakes.</div>`,
      },
      {
        label: "📘 Explained",
        content: `<p>Gradient descent updates weights: <code>w = w − lr × ∇L(w)</code>. The <strong>learning rate</strong> controls step size — too big and you overshoot, too small and training crawls.</p>
<p>Variants: <strong>SGD</strong> (update per example), <strong>Mini-batch GD</strong> (per batch), <strong>Adam</strong> (adaptive per-parameter learning rates — the default today).</p>`,
      },
      {
        label: "⚡ Deep",
        content: `<p>For non-convex loss landscapes, gradient descent finds local minima. In over-parameterized models, most local minima generalize similarly well (Goodfellow et al.), and saddle points are less problematic than classically feared.</p>
<p>Adam (Kingma & Ba, 2014): <code>m = β₁m + (1-β₁)∇L; v = β₂v + (1-β₂)∇L²; w -= lr × m̂/√(v̂+ε)</code>. SAM seeks flat minima that generalize better.</p>`,
      },
    ],
  },
  {
    id: "loss-fn",
    title: "Loss Functions",
    subtitle: "Measuring how wrong the model is",
    tier: 3,
    icon: "🎯",
    children: [],
    related: ["gradient-descent", "supervised"],
    prereqs: ["supervised"],
    depths: [
      {
        label: "🧒 Simple",
        content: `<p>A loss function is the AI's score for how wrong it is. Lower = better. The AI tries hard to get to zero!</p>
<div class="analogy">🎯 Like darts — the further from the bullseye, the higher your penalty. The AI minimizes that penalty.</div>`,
      },
      {
        label: "📘 Explained",
        content: `<p>Common choices: <strong>MSE</strong> for regression (penalizes large errors heavily), <strong>Cross-entropy</strong> for classification (punishes confident wrong predictions most), <strong>Huber loss</strong> for robustness to outliers.</p>
<p>Choosing the right loss defines what "good" means — it encodes your real-world objective into math.</p>`,
      },
      {
        label: "⚡ Deep",
        content: `<p>Minimizing cross-entropy equals maximizing log-likelihood of data under the model (MLE). MSE corresponds to a Gaussian likelihood assumption on outputs.</p>
<p>Sharpness-Aware Minimization (SAM) modifies the loss landscape: <code>L_SAM(w) = max_{||ε||≤ρ} L(w+ε)</code>. Flat minima generalize better empirically.</p>`,
      },
    ],
  },
  {
    id: "overfitting",
    title: "Overfitting",
    subtitle: "Memorizing instead of truly learning",
    tier: 2,
    icon: "📝",
    children: [],
    related: ["data", "supervised"],
    prereqs: ["data"],
    depths: [
      {
        label: "🧒 Simple",
        content: `<p>Overfitting is when an AI memorizes the answers instead of learning the pattern — like memorizing test questions without understanding the subject.</p>
<div class="analogy">📝 If you memorized every past math test question but never understood how math works, you'd fail on any new question. That's overfitting!</div>`,
      },
      {
        label: "📘 Explained",
        content: `<p>An overfit model performs great on training data but badly on new data. It learned noise specific to the training set instead of the true underlying pattern.</p>
<p>Fixes: more data, <strong>regularization</strong> (L1/L2 penalties), <strong>dropout</strong>, <strong>early stopping</strong>, <strong>cross-validation</strong>.</p>`,
      },
      {
        label: "⚡ Deep",
        content: `<p>Bias-variance decomposition: Test Error = Bias² + Variance + Irreducible Noise. Overfitting = high variance. The double-descent phenomenon (Belkin et al. 2019): beyond the interpolation threshold, test error can decrease again as model size grows.</p>`,
      },
    ],
  },
  {
    id: "backprop",
    title: "Backpropagation",
    subtitle: "Tracing responsibility for errors",
    tier: 3,
    icon: "🔗",
    children: [],
    related: ["gradient-descent", "neural-net"],
    prereqs: ["neural-net", "gradient-descent"],
    depths: [
      {
        label: "📘 Explained",
        content: `<p>Backpropagation computes gradients in a neural network by applying the <strong>chain rule</strong> of calculus backwards through all layers — telling each weight how much it contributed to the final error.</p>
<div class="analogy">🔗 If you know the error at the output, you can trace it backwards through every connection to see exactly who was responsible — and by how much.</div>`,
      },
      {
        label: "⚡ Deep",
        content: `<p>Backprop computes ∂L/∂w via: ∂L/∂w = ∂L/∂a × ∂a/∂z × ∂z/∂w. Modern frameworks (PyTorch, JAX) implement this via <strong>automatic differentiation</strong> — building a computational graph forward, differentiating in reverse.</p>
<pre><code>loss = criterion(output, target)
loss.backward()     # PyTorch autograd
optimizer.step()    # w -= lr * w.grad</code></pre>`,
      },
      {
        label: "🧬 Research",
        content: `<p>Backprop requires storing all intermediate activations — a primary GPU memory bottleneck. <strong>Gradient checkpointing</strong> trades compute for memory by recomputing activations during backprop instead of storing them.</p>
<p>Active research: biologically plausible alternatives — target propagation, forward-forward algorithm (Hinton, 2022).</p>`,
      },
    ],
  },
  {
    id: "transformer",
    title: "Transformer",
    subtitle: "Attention is all you need",
    tier: 3,
    icon: "⚡",
    children: ["llm", "attention"],
    related: ["neural-net", "backprop"],
    prereqs: ["neural-net"],
    depths: [
      {
        label: "📘 Explained",
        content: `<p>The Transformer (Vaswani et al. 2017) powers GPT, Claude, BERT, and nearly all modern AI. Its key innovation: <strong>self-attention</strong> — every part of the input looks at every other part simultaneously instead of processing left-to-right.</p>
<div class="analogy">📖 In "The animal didn't cross the street because it was tired", your brain connects "it" to "animal". Self-attention does exactly that — jumps directly between related words regardless of distance.</div>`,
      },
      {
        label: "⚡ Deep",
        content: `<p>Self-attention: <code>Attention(Q,K,V) = softmax(QKᵀ/√d_k)V</code>. Each token computes query Q, key K, value V projections. Multi-head attention runs this in parallel with different projections.</p>
<pre><code>scores = (Q @ K.transpose(-2,-1)) / (d_k**0.5)
weights = F.softmax(scores, dim=-1)
output = weights @ V</code></pre>`,
      },
      {
        label: "🧬 Research",
        content: `<p>Open questions: Why do emergent capabilities appear sharply at certain scales? <strong>Mechanistic interpretability</strong> reverse-engineers transformer circuits. <strong>FlashAttention</strong> (Dao et al.) speeds up via IO-aware GPU tiling. Sparse variants (Longformer, BigBird) tackle O(n²) for long sequences.</p>`,
      },
    ],
  },
  {
    id: "attention",
    title: "Attention Mechanism",
    subtitle: "Teaching models to focus on what matters",
    tier: 4,
    icon: "👁️",
    children: [],
    related: ["transformer", "llm"],
    prereqs: ["transformer"],
    depths: [
      {
        label: "⚡ Deep",
        content: `<p>Attention (Bahdanau et al. 2015) solved the encoder bottleneck in neural machine translation — instead of compressing an entire source sentence into one vector, the decoder dynamically queries all encoder states.</p>
<p>Self-attention: every position attends to every other position in the <em>same</em> sequence, creating rich contextual representations that capture long-range dependencies.</p>`,
      },
      {
        label: "🧬 Research",
        content: `<p>FlashAttention (Dao et al.) doesn't change the math — it radically speeds up computation via IO-aware tiling on GPU memory hierarchies, reducing memory reads/writes from O(n²) to O(n).</p>
<p>Mechanistic interpretability identifies <strong>induction heads</strong> — attention heads that implement in-context learning by pattern-matching recent context. (Olsson et al., 2022)</p>`,
      },
    ],
  },
  {
    id: "llm",
    title: "Large Language Models",
    subtitle: "GPT-4, Claude, Gemini & beyond",
    tier: 4,
    icon: "💬",
    children: ["rlhf"],
    related: ["transformer", "attention"],
    prereqs: ["transformer"],
    depths: [
      {
        label: "📘 Explained",
        content: `<p>Large Language Models (LLMs) are Transformer models trained on massive text to predict the next token. From this simple objective at enormous scale, they develop coding, reasoning, translation, summarization, and more.</p>
<p>Key models: <strong>GPT-4</strong> (OpenAI), <strong>Claude</strong> (Anthropic), <strong>Gemini</strong> (Google), <strong>Llama</strong> (Meta — open weights).</p>`,
      },
      {
        label: "⚡ Deep",
        content: `<p>Pretraining: minimize cross-entropy of P(token_t | token_1..t-1). Post-training pipeline: Pretraining → SFT → Reward Modeling → RLHF/DPO.</p>
<p>Scaling laws (Hoffmann et al. 2022): optimal training balances model size and token count equally — N ∝ C^0.5, D ∝ C^0.5.</p>`,
      },
      {
        label: "🧬 Research",
        content: `<p>Open questions: <strong>Emergent capabilities</strong> — real phase transitions or metric artifacts? <strong>Mechanistic interpretability</strong> — what circuits implement reasoning? <strong>Alignment</strong> — ensuring LLMs are honest and safe. <strong>Inference efficiency</strong> — speculative decoding, quantization, distillation.</p>`,
      },
    ],
  },
  {
    id: "rlhf",
    title: "RLHF",
    subtitle: "Aligning AI with human values",
    tier: 4,
    icon: "🤝",
    children: [],
    related: ["llm", "gradient-descent"],
    prereqs: ["llm"],
    depths: [
      {
        label: "⚡ Deep",
        content: `<p>Reinforcement Learning from Human Feedback (RLHF) aligns LLMs to be helpful, harmless, and honest. Pipeline: (1) collect human comparisons, (2) train a <strong>reward model</strong> on preferences, (3) fine-tune the LLM with PPO to maximize reward while staying close to the original model (KL penalty).</p>`,
      },
      {
        label: "🧬 Research",
        content: `<p><strong>DPO</strong> (Rafailov et al. 2023) reformulates RLHF as a simple cross-entropy loss on preference pairs — eliminating the separate reward model and unstable RL training.</p>
<p><strong>Constitutional AI</strong> (Anthropic): explicit principles + self-critique reduce reliance on human feedback. Open problems: reward hacking at scale, scalable oversight, out-of-distribution alignment.</p>`,
      },
    ],
  },
];

// Lookup map for O(1) access by ID
export const NODE_MAP: Record<string, ConceptNode> = Object.fromEntries(
  NODES.map((n) => [n.id, n])
);

// Helper: get all nodes belonging to a tier
export function getNodesByTier(tier: number): ConceptNode[] {
  return NODES.filter((n) => n.tier === tier);
}

// Helper: get child nodes for a given node
export function getChildNodes(node: ConceptNode): ConceptNode[] {
  return node.children.map((id) => NODE_MAP[id]).filter(Boolean);
}

// Helper: get prerequisite nodes for a given node
export function getPrereqNodes(node: ConceptNode): ConceptNode[] {
  return node.prereqs.map((id) => NODE_MAP[id]).filter(Boolean);
}

// Helper: get related nodes for a given node
export function getRelatedNodes(node: ConceptNode): ConceptNode[] {
  return node.related.map((id) => NODE_MAP[id]).filter(Boolean);
}

// For static generation: all node IDs
export function getAllNodeIds(): string[] {
  return NODES.map((n) => n.id);
}
