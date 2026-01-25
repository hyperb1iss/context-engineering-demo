/**
 * Type definitions for conversation messages
 */

export interface UserMessage {
  type: 'user';
  content: string;
}

export interface AssistantMessage {
  type: 'assistant';
  content: string;
}

export interface ToolUseMessage {
  type: 'tool_use';
  name: string;
  params: Record<string, unknown>;
  id?: string;
}

export interface ToolResultMessage {
  type: 'tool_result';
  toolUseId: string;
  content: string;
  isError?: boolean;
}

export interface AgentSpawnMessage {
  type: 'agent_spawn';
  description: string;
  prompt: string;
}

export type ConversationMessage =
  | UserMessage
  | AssistantMessage
  | ToolUseMessage
  | ToolResultMessage
  | AgentSpawnMessage;
