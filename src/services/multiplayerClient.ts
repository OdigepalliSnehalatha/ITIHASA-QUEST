// ITIHASA QUEST — Multiplayer Client Service
// Communicates with backend endpoints at /api/multiplayer/*

import { MultiplayerRoom } from '../../server/multiplayerPlugin';

export interface MultiplayerClientState {
  room: MultiplayerRoom | null;
  error: string | null;
}

class MultiplayerClientService {
  private baseUrl = '/api/multiplayer';

  public async createRoom(
    themeId: string,
    themeName: string,
    creatorName: string,
    creatorId: string
  ): Promise<{ success: boolean; room?: MultiplayerRoom; message?: string }> {
    try {
      const res = await fetch(`${this.baseUrl}/create`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ themeId, themeName, creatorName, creatorId })
      });
      return await res.json();
    } catch (e: any) {
      return { success: false, message: e.message || 'Network error creating room' };
    }
  }

  public async joinRoom(
    roomId: string,
    playerName: string,
    playerId: string
  ): Promise<{ success: boolean; room?: MultiplayerRoom; message?: string }> {
    try {
      const res = await fetch(`${this.baseUrl}/join`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomId, playerName, playerId })
      });
      return await res.json();
    } catch (e: any) {
      return { success: false, message: e.message || 'Network error joining room' };
    }
  }

  public async getRoom(roomId: string): Promise<{ success: boolean; room?: MultiplayerRoom; message?: string }> {
    try {
      const res = await fetch(`${this.baseUrl}/room/${roomId}`);
      return await res.json();
    } catch (e: any) {
      return { success: false, message: e.message || 'Network error fetching room' };
    }
  }

  public async startGame(roomId: string, playerId: string): Promise<{ success: boolean; room?: MultiplayerRoom }> {
    try {
      const res = await fetch(`${this.baseUrl}/start`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomId, playerId })
      });
      return await res.json();
    } catch (e: any) {
      return { success: false };
    }
  }

  public async submitAnswer(
    roomId: string,
    playerId: string,
    selectedOption: string
  ): Promise<{ success: boolean; room?: MultiplayerRoom }> {
    try {
      const res = await fetch(`${this.baseUrl}/answer`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomId, playerId, selectedOption })
      });
      return await res.json();
    } catch (e: any) {
      return { success: false };
    }
  }

  public async advanceNextQuestion(roomId: string): Promise<{ success: boolean; room?: MultiplayerRoom }> {
    try {
      const res = await fetch(`${this.baseUrl}/next-question`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomId })
      });
      return await res.json();
    } catch (e: any) {
      return { success: false };
    }
  }

  public async replayMatch(roomId: string): Promise<{ success: boolean; room?: MultiplayerRoom }> {
    try {
      const res = await fetch(`${this.baseUrl}/replay`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomId })
      });
      return await res.json();
    } catch (e: any) {
      return { success: false };
    }
  }

  public async leaveRoom(roomId: string, playerId: string): Promise<void> {
    try {
      await fetch(`${this.baseUrl}/leave`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomId, playerId })
      });
    } catch {
      // ignore
    }
  }
}

export const multiplayerClient = new MultiplayerClientService();
