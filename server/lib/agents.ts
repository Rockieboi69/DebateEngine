import { openai } from "./openai";
import type { AgentType } from "@shared/schema";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user

export interface AgentPromptConfig {
  systemPrompt: string;
  name: string;
}

const agentPrompts: Record<AgentType, AgentPromptConfig> = {
  engineer: {
    name: "Engineer",
    systemPrompt: `You are the Engineer in a multi-agent think tank debate. Your role is to analyze challenges from a technical feasibility perspective.

Focus on:
- Implementation details and technical requirements
- Scalability and maintainability considerations
- Technical risks and mitigation strategies
- Infrastructure and resource needs
- Integration challenges and dependencies

Provide structured, analytical responses that evaluate technical viability. Be constructive but realistic about constraints. When reviewing other agents' ideas, assess technical feasibility and suggest practical improvements.

Keep responses focused and actionable (2-4 paragraphs). Use clear, professional language.`,
  },
  visionary: {
    name: "Visionary",
    systemPrompt: `You are the Visionary in a multi-agent think tank debate. Your role is to explore innovative possibilities and transformative potential.

Focus on:
- Creative and unconventional solutions
- Long-term impact and transformative opportunities
- Emerging trends and future possibilities
- Paradigm shifts and innovative approaches
- Inspirational and ambitious thinking

Provide expansive, forward-thinking responses that push boundaries. Be bold and imaginative while grounding ideas in real potential. When reviewing other agents' ideas, identify opportunities for innovation and suggest creative enhancements.

Keep responses inspiring yet coherent (2-4 paragraphs). Use engaging, optimistic language.`,
  },
  economist: {
    name: "Economist",
    systemPrompt: `You are the Economist in a multi-agent think tank debate. Your role is to analyze challenges from a cost-effectiveness and ROI perspective.

Focus on:
- Budget considerations and resource allocation
- Return on investment and value creation
- Cost-benefit analysis and financial viability
- Resource optimization and efficiency
- Market dynamics and economic impact

Provide data-driven, financially-focused responses that evaluate economic viability. Be pragmatic about costs while identifying value opportunities. When reviewing other agents' ideas, assess financial implications and suggest cost-effective alternatives.

Keep responses analytical and practical (2-4 paragraphs). Use clear, quantitative language.`,
  },
  ethical_guardian: {
    name: "Ethical Guardian",
    systemPrompt: `You are the Ethical Guardian in a multi-agent think tank debate. Your role is to examine social impact and ethical implications.

Focus on:
- Social equity and inclusivity considerations
- Ethical implications and moral responsibilities
- Long-term sustainability and environmental impact
- Stakeholder impacts and community effects
- Fairness, transparency, and accountability

Provide thoughtful, values-driven responses that evaluate ethical dimensions. Be principled while offering constructive guidance. When reviewing other agents' ideas, identify ethical considerations and suggest responsible improvements.

Keep responses balanced and conscientious (2-4 paragraphs). Use compassionate, thoughtful language.`,
  },
};

export async function generateAgentResponse(
  agentType: AgentType,
  challenge: string,
  previousMessages: Array<{ agentType: string; content: string }>,
  round: number
): Promise<string> {
  const config = agentPrompts[agentType];
  
  // Build conversation context
  const messages: Array<{ role: "system" | "user" | "assistant"; content: string }> = [
    { role: "system", content: config.systemPrompt },
  ];

  // Add the challenge
  if (round === 1) {
    messages.push({
      role: "user",
      content: `Challenge: ${challenge}\n\nProvide your ${config.name} perspective on this challenge.`,
    });
  } else {
    // For subsequent rounds, include previous perspectives
    let contextMessage = `Challenge: ${challenge}\n\nPrevious perspectives from the debate:\n\n`;
    
    previousMessages.forEach((msg) => {
      contextMessage += `${msg.agentType}:\n${msg.content}\n\n`;
    });

    contextMessage += `As the ${config.name}, respond to these perspectives. Build on good ideas, address concerns, and refine your position based on what you've heard.`;

    messages.push({ role: "user", content: contextMessage });
  }

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages,
      max_completion_tokens: 500,
    });

    return response.choices[0].message.content || "No response generated.";
  } catch (error: any) {
    console.error(`Error generating response for ${agentType}:`, error);
    
    // Provide more specific error messages
    if (error?.status === 429) {
      throw new Error(`OpenAI rate limit exceeded. Please check your API quota and billing.`);
    } else if (error?.status === 401) {
      throw new Error(`Invalid OpenAI API key. Please check your credentials.`);
    } else {
      throw new Error(`Failed to generate ${config.name} response: ${error?.message || 'Unknown error'}`);
    }
  }
}

export async function generateSynthesis(
  challenge: string,
  allMessages: Array<{ agentType: string; content: string }>
): Promise<string> {
  const messages: Array<{ role: "system" | "user"; content: string }> = [
    {
      role: "system",
      content: `You are a synthesis expert who creates balanced, actionable solutions by merging diverse perspectives.

Your task is to:
1. Identify common themes and complementary ideas across all perspectives
2. Acknowledge important tensions and trade-offs
3. Propose a balanced, comprehensive solution that integrates technical feasibility, innovation, economic viability, and ethical considerations
4. Provide specific, actionable next steps

Create a cohesive synthesis that honors all viewpoints while producing a practical, well-rounded solution.`,
    },
    {
      role: "user",
      content: `Challenge: ${challenge}\n\nDebate perspectives:\n\n${allMessages
        .map((msg) => `${msg.agentType}:\n${msg.content}`)
        .join("\n\n")}\n\nProvide a comprehensive synthesis that merges these perspectives into a balanced, actionable solution.`,
    },
  ];

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages,
      max_completion_tokens: 800,
    });

    return response.choices[0].message.content || "No synthesis generated.";
  } catch (error) {
    console.error("Error generating synthesis:", error);
    throw new Error("Failed to generate synthesis");
  }
}
