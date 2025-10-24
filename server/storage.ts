import { type Debate, type InsertDebate, type Message, type InsertMessage, type DebateWithMessages } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Debates
  createDebate(debate: InsertDebate): Promise<Debate>;
  getDebate(id: string): Promise<Debate | undefined>;
  getDebateWithMessages(id: string): Promise<DebateWithMessages | undefined>;
  getAllDebates(): Promise<DebateWithMessages[]>;
  updateDebate(id: string, updates: Partial<Debate>): Promise<Debate | undefined>;
  
  // Messages
  createMessage(message: InsertMessage): Promise<Message>;
  getMessagesByDebate(debateId: string): Promise<Message[]>;
}

export class MemStorage implements IStorage {
  private debates: Map<string, Debate>;
  private messages: Map<string, Message>;

  constructor() {
    this.debates = new Map();
    this.messages = new Map();
  }

  async createDebate(insertDebate: InsertDebate): Promise<Debate> {
    const id = randomUUID();
    const debate: Debate = {
      id,
      challenge: insertDebate.challenge,
      status: "in_progress",
      currentRound: 1,
      totalRounds: insertDebate.totalRounds || 3,
      synthesis: null,
      createdAt: new Date(),
    };
    this.debates.set(id, debate);
    return debate;
  }

  async getDebate(id: string): Promise<Debate | undefined> {
    return this.debates.get(id);
  }

  async getDebateWithMessages(id: string): Promise<DebateWithMessages | undefined> {
    const debate = this.debates.get(id);
    if (!debate) return undefined;

    const messages = Array.from(this.messages.values())
      .filter((m) => m.debateId === id)
      .sort((a, b) => a.round - b.round || a.order - b.order);

    return { ...debate, messages };
  }

  async getAllDebates(): Promise<DebateWithMessages[]> {
    const debates = Array.from(this.debates.values())
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return debates.map((debate) => {
      const messages = Array.from(this.messages.values())
        .filter((m) => m.debateId === debate.id)
        .sort((a, b) => a.round - b.round || a.order - b.order);
      
      return { ...debate, messages };
    });
  }

  async updateDebate(id: string, updates: Partial<Debate>): Promise<Debate | undefined> {
    const debate = this.debates.get(id);
    if (!debate) return undefined;

    const updated = { ...debate, ...updates };
    this.debates.set(id, updated);
    return updated;
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const id = randomUUID();
    const message: Message = {
      id,
      debateId: insertMessage.debateId,
      agentType: insertMessage.agentType,
      content: insertMessage.content,
      round: insertMessage.round,
      order: insertMessage.order,
      createdAt: new Date(),
    };
    this.messages.set(id, message);
    return message;
  }

  async getMessagesByDebate(debateId: string): Promise<Message[]> {
    return Array.from(this.messages.values())
      .filter((m) => m.debateId === debateId)
      .sort((a, b) => a.round - b.round || a.order - b.order);
  }
}

export const storage = new MemStorage();
