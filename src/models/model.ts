import { ChatOllama } from "@langchain/ollama";

export const model = new ChatOllama({
  model: "mistral:7b",
  temperature: 0,
  think: false,
  // verbose: true,
  // stop: ["\nObservation:"],
  // streaming: true,
});
