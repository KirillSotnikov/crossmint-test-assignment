import { ComethDirection, GoalResponse, SoloonColor } from './types';
import { retrier } from './helpers';
import { CROSSMINT_CANDIDATE_ID, CROSSMINT_API_URL } from './config';

export class Api {
  private baseUrl: string;
  private candidateId: string;

  constructor({
    baseUrl = CROSSMINT_API_URL,
    candidateId = CROSSMINT_CANDIDATE_ID,
}: {
    baseUrl?: string;
    candidateId?: string;
  }) {
    this.baseUrl = baseUrl;
    this.candidateId = candidateId;
  }

  private async requestApi<P, R>(url: string, body: P, method: string = 'POST'): Promise<R> {
    const response = await retrier<Response>(
      () => fetch(`${this.baseUrl}${url}`, {
        method,
        body: JSON.stringify({
          ...body,
          candidateId: this.candidateId,
        }),
        headers: {
          'Content-Type': 'application/json',
        },
      }).then(response => {
        if ([429].includes(response.status)) {
          throw new Error(response.statusText);
        }
        return response;
      })
    )
    if (!response.ok) {
      throw new Error(response.statusText);
    }
    return response.json();
    }

  async getGoalMap(): Promise<GoalResponse> {
    const response = await fetch(`${this.baseUrl}/map/${this.candidateId}/goal`);
    if (!response.ok) {
      throw new Error(response.statusText);
    }
    return response.json();
  }

  async drawPolyanets(x: number, y: number): Promise<void> {
    await this.requestApi<{
      row: number;
      column: number;
    }, {}>('/polyanets', {
      row: x,
      column: y,
    });
  }
  
  async drawSoloons(x: number, y: number, color: SoloonColor): Promise<void> {
    await this.requestApi<{
      row: number;
      column: number;
      color: SoloonColor;
    }, {}>('/soloons', {
      row: x,
      column: y,
      color,
    });
  }
  
  async drawComeths(x: number, y: number, direction: ComethDirection): Promise<void> {
    await this.requestApi<{
      row: number;
      column: number;
      direction: ComethDirection;
    }, {}>('/comeths', {
      row: x,
      column: y,
      direction,
    });
  }
}