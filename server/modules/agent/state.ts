import { Annotation, MessagesAnnotation } from "@langchain/langgraph";

type UserDetails = {
    employeeId: string;
    action: "SECURITY" | "CHAT";
}

export const GraphState = Annotation.Root({
    ...MessagesAnnotation.spec,
    userDetails: Annotation<UserDetails>(),
})