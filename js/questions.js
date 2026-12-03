/* =========================================================
   Quizly — Question bank (Agentic AI)
   Edit this file to change the questions.

   Each entry:
     q       : the question text
     options : exactly four answer choices
     correct : index (0-3) of the right option, in the order written
     why     : short explanation shown after answering and in the review
   ========================================================= */

window.QUIZ_QUESTIONS = [
  {
    q: "What best describes an AI agent?",
    options: [
      "A model that only answers one prompt at a time",
      "A system that perceives its environment and takes actions to reach a goal",
      "A fixed set of rules with no learning ability",
      "A database of pre-written responses"
    ],
    correct: 1,
    why: "Agents pair a model with the ability to observe, decide and act — often over many steps."
  },
  {
    q: "In agentic AI, what is “tool use” (function calling)?",
    options: [
      "Compressing a model to run on a phone",
      "Encrypting a model’s weights",
      "Letting the model call external functions or APIs to fetch data or act",
      "Fine-tuning a model on a company’s documents"
    ],
    correct: 2,
    why: "Tool use extends an agent past its training data — web search, code execution, databases and more."
  },
  {
    q: "What does the ReAct pattern combine in an LLM agent?",
    options: [
      "Rendering and animation",
      "Reasoning and acting, with thoughts interleaved with tool calls",
      "Reward modelling and regression",
      "Recursion and attention"
    ],
    correct: 1,
    why: "ReAct alternates reasoning traces with actions, so each tool result informs the next thought."
  },
  {
    q: "What is the main role of memory in an AI agent?",
    options: [
      "Increasing the model’s parameter count",
      "Making responses deliberately random",
      "Storing and recalling information across steps or sessions",
      "Reducing the model’s electricity use"
    ],
    correct: 2,
    why: "Short-term memory holds the current task; long-term memory persists facts and preferences."
  },
  {
    q: "In a multi-agent setup, what does an orchestrator agent do?",
    options: [
      "Trains the base language model",
      "Coordinates and delegates tasks to specialised agents",
      "Acts only as the user interface",
      "Handles billing for API usage"
    ],
    correct: 1,
    why: "The orchestrator plans the work, routes subtasks and merges the results from worker agents."
  },
  {
    q: "Why do agents commonly use RAG (Retrieval-Augmented Generation)?",
    options: [
      "To generate images from text prompts",
      "To ground answers in external knowledge retrieved at runtime",
      "To train a model from scratch",
      "To remove the need for any prompt"
    ],
    correct: 1,
    why: "RAG fetches relevant documents at runtime, so answers rest on fresh, verifiable context."
  },
  {
    q: "What does chain-of-thought prompting encourage a model to do?",
    options: [
      "Reason through intermediate steps before giving an answer",
      "Reply with a single word",
      "Skip reasoning to save tokens",
      "Use only tools and never text"
    ],
    correct: 0,
    why: "Breaking a problem into explicit steps improves performance on multi-step reasoning tasks."
  },
  {
    q: "Which risk is most closely tied to agents taking real-world actions?",
    options: [
      "Faster inference than expected",
      "Lower cloud costs",
      "Unintended or unsafe actions without human approval",
      "Improved multilingual support"
    ],
    correct: 2,
    why: "Once an agent can send emails, move money or change systems, guardrails matter more than raw accuracy."
  },
  {
    q: "What does “human-in-the-loop” mean in an agentic workflow?",
    options: [
      "A person reviews or approves key agent decisions and actions",
      "A human writes every prompt in advance",
      "The agent replaces all human workers",
      "A human retrains the model for every request"
    ],
    correct: 0,
    why: "Human oversight is a control point — especially before irreversible actions like payments or deletions."
  },
  {
    q: "What is prompt injection in the context of AI agents?",
    options: [
      "A way to speed up prompt processing",
      "Adding more context to a system prompt",
      "A fine-tuning method for agents",
      "Malicious instructions hidden in content that hijack the agent’s behaviour"
    ],
    correct: 3,
    why: "Untrusted text — a web page, email or document — can carry instructions that override the real task."
  }
];
