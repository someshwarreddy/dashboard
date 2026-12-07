export type AppMessageType = 'success' | 'error' | 'warning' | 'info';

export interface AppMessage {
  id: string;
  type: AppMessageType;
  message: string;
  duration?: number;
}