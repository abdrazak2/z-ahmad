
export enum ToolType {
  IMAGE = 'IMAGE',
  VIDEO = 'VIDEO',
  WEB_APP = 'WEB_APP',
  UNITY = 'UNITY',
  GODOT = 'GODOT'
}

export interface GenerationRecord {
  id: string;
  type: ToolType;
  prompt: string;
  result: string; 
  timestamp: number;
}
