import type { Role } from '../generated/prisma/enums.js';

export const DEFAULT_CHAT_ROOM = 'GLOBAL';
export const MAX_CHAT_ROOM_LENGTH = 191;

export interface ChatUserProfileSummary {
  fullName: string;
  avatarUrl: string | null;
  reputationPoints: number;
}

export interface ChatSenderSummary {
  id: number;
  uuid: string;
  username: string;
  role: Role;
  profile: ChatUserProfileSummary | null;
}

export interface ChatReplyToSummary {
  id: number;
  uuid: string;
  message: string;
  sender: ChatSenderSummary;
}

export interface ChatMessageItem {
  id: number;
  uuid: string;
  room: string;
  message: string;
  senderId: number;
  replyToId: number | null;
  createdAt: Date;
  sender: ChatSenderSummary;
  replyTo: ChatReplyToSummary | null;
}

export interface ChatMessagesResponse {
  room: string;
  data: ChatMessageItem[];
  hasMore: boolean;
}

export interface ChatMessageDeletedPayload {
  id: number;
  uuid: string;
  room: string;
}

/**
 * Normalizes a chat room name by trimming whitespace and defaulting
 * omitted, null, empty, or whitespace-only values to `'GLOBAL'` while preserving case.
 */
export function normalizeChatRoom(room?: string | null): string {
  if (typeof room !== 'string') {
    return DEFAULT_CHAT_ROOM;
  }

  const trimmed = room.trim();
  return trimmed.length > 0 ? trimmed : DEFAULT_CHAT_ROOM;
}
