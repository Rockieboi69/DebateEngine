import { storage } from "../storage";
import { generateAgentResponse, generateSynthesis } from "./agents";
import type { AgentType } from "@shared/schema";

const AGENT_ORDER: AgentType[] = ["engineer", "visionary", "economist", "ethical_guardian"];

export async function runDebateRound(debateId: string, round: number): Promise<void> {
  const debate = await storage.getDebate(debateId);
  if (!debate) {
    throw new Error("Debate not found");
  }

  // Get all previous messages for context
  const previousMessages = await storage.getMessagesByDebate(debateId);
  const previousMessagesContext = previousMessages.map((msg) => ({
    agentType: msg.agentType,
    content: msg.content,
  }));

  // Generate responses from each agent in order
  for (let i = 0; i < AGENT_ORDER.length; i++) {
    const agentType = AGENT_ORDER[i];
    
    try {
      const response = await generateAgentResponse(
        agentType,
        debate.challenge,
        previousMessagesContext,
        round
      );

      await storage.createMessage({
        debateId,
        agentType,
        content: response,
        round,
        order: i,
      });

      // Add to context for next agent in this round
      previousMessagesContext.push({
        agentType,
        content: response,
      });
    } catch (error) {
      console.error(`Error generating response for ${agentType} in round ${round}:`, error);
      throw error;
    }
  }

  // Update debate progress
  await storage.updateDebate(debateId, {
    currentRound: round,
  });
}

async function completeDebate(debateId: string): Promise<void> {
  const debate = await storage.getDebate(debateId);
  if (!debate) {
    throw new Error("Debate not found");
  }

  const allMessages = await storage.getMessagesByDebate(debateId);
  const messagesContext = allMessages.map((msg) => ({
    agentType: msg.agentType,
    content: msg.content,
  }));

  try {
    const synthesis = await generateSynthesis(debate.challenge, messagesContext);

    await storage.updateDebate(debateId, {
      status: "completed",
      synthesis,
    });
  } catch (error) {
    console.error("Error generating synthesis:", error);
    throw error;
  }
}

export async function startDebate(debateId: string): Promise<void> {
  const debate = await storage.getDebate(debateId);
  if (!debate) {
    throw new Error("Debate not found");
  }

  try {
    // Run all rounds sequentially
    for (let round = 1; round <= debate.totalRounds; round++) {
      await runDebateRound(debateId, round);
    }

    // After all rounds, generate synthesis
    await completeDebate(debateId);
  } catch (error) {
    console.error(`Debate ${debateId} failed:`, error);
    // Mark debate as failed
    await storage.updateDebate(debateId, {
      status: "completed",
      synthesis: `The debate could not be completed due to an error: ${error instanceof Error ? error.message : 'Unknown error'}. This may be due to API rate limits or connectivity issues. Please try again later.`,
    });
    throw error;
  }
}
