export enum FigureType {
    POLYANET = 'POLYANET',
    SOLOON = 'SOLOON',
    COMETH = 'COMETH',
  }
  
export type CellResult = { type: FigureType.POLYANET } | { type: FigureType.SOLOON, color: SoloonColor } | { type: FigureType.COMETH, direction: ComethDirection } | null;
  
export enum ComethDirection {
    UP = 'up',
    DOWN = 'down',
    LEFT = 'left',
    RIGHT = 'right',
}
  
export enum SoloonColor {
    RED = 'red',
    BLUE = 'blue',
    PURPLE = 'purple',
    WHITE = 'white',
}
  
export interface GoalResponse {
    goal: Array<Array<string>>
}