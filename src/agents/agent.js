import { StateGraph, START, END, MemorySaver } from "@langchain/langgraph";
import { ToolMessage } from "@langchain/core/messages";
import { model } from "../models/model.js";
import { bprSearchTool } from "../tools/searchBprTool.js";
import { vehicleSearchTool } from "../tools/vehicleSearchTool.js";

const tools = [bprSearchTool, vehicleSearchTool];
const modelWithTools = model.bindTools(tools);
const checkpointer = new MemorySaver();

function shouldContinue(state) {
  const messages = state.messages;
  const lastMessage = messages[messages.length - 1];
  if (lastMessage.tool_calls && lastMessage.tool_calls.length > 0) {
    return "tools";
  }
  return END;
}

async function callModel(state) {
  const messages = state.messages;
  const response = await modelWithTools.invoke(messages);
  return { messages: [response] };
}

async function callTools(state) {
  const messages = state.messages;
  const lastMessage = messages[messages.length - 1];
  const toolCalls = lastMessage.tool_calls;
  if (!toolCalls || toolCalls.length === 0) return state;

  const toolResults = [];
  for (const toolCall of toolCalls) {
    const tool = tools.find((t) => t.name === toolCall.name);
    if (tool) {
      const result = await tool.invoke(toolCall.args);
      toolResults.push(new ToolMessage(result, toolCall.id));
    }
  }
  return { messages: toolResults };
}

const workflow = new StateGraph({
  channels: {
    messages: {
      reducer: (x, y) => x.concat(y),
      default: () => [],
    },
  },
});

workflow.addNode("agent", callModel);
workflow.addNode("tools", callTools);
workflow.addEdge(START, "agent");
workflow.addConditionalEdges("agent", shouldContinue);
workflow.addEdge("tools", "agent");

const agent = workflow.compile({ checkpointer });

export const ask = async (query, threadId) => {
  const config = { configurable: { thread_id: threadId } };
  const result = await agent.invoke(
    { messages: [{ role: "user", content: query }] },
    config
  );

  // Return the last message content
  const lastMessage = result.messages[result.messages.length - 1];
  return { response: lastMessage.content };
};
