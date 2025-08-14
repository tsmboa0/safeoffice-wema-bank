import {ChatPromptTemplate, MessagesPlaceholder} from "@langchain/core/prompts";
import { MemorySaver, StateGraph, START, END } from "@langchain/langgraph";
import {LLM} from "./utils/models";
import {GraphState} from "./state";
import { SECURITY_AGENT, MY_PADI } from "./prompts";

const CallModel = async(state: typeof GraphState.State) => {
    console.log("Calling model");
    
    const {messages, userDetails} = state;
    const {action} = userDetails;

    const prompt = ChatPromptTemplate.fromMessages([
        ["system", action === "SECURITY" ? SECURITY_AGENT : MY_PADI],
        new MessagesPlaceholder("messages"),
    ]);

    const chain = prompt.pipe(LLM);

    const response = await chain.invoke({
        messages,
    });

    console.log(`The action is ${action}: And response is ${response.content}`);

    return {
        messages: [response],
    };
}

const memory = new MemorySaver();
const graph = new StateGraph(GraphState)
.addNode("callModel", CallModel)
.addEdge(START, "callModel")
.addEdge("callModel", END);

export const Agent = graph.compile({
    checkpointer: memory,
});