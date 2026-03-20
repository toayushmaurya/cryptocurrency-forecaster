export interface SimulationState {
  volume: number;
  rsi: number;
  sentiment: number;
}

export interface MarketSignal {
  action: 'BUY' | 'SELL' | 'NEUTRAL';
  confidence: number;
  score: number;
}

export interface Strategy {
  entry: string;
  stopLoss: string;
  takeProfit: string;
  rationale: string;
}

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  ANALYSIS = 'ANALYSIS',
  MARKET_ANALYSIS = 'MARKET_ANALYSIS',
  ANIMATION = 'ANIMATION',
  METHODOLOGY = 'METHODOLOGY',
  TEAM = 'TEAM',
}

export interface LogEntry {
  id: string;
  timestamp: Date;
  source: 'User' | 'AI' | 'System';
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}