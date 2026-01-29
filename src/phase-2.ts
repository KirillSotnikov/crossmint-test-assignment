import { SoloonColor, ComethDirection, CellResult, FigureType } from './types';
import { Api } from './api';

const api = new Api({})

const parseCell = (cell: string): CellResult => {
  const splited = cell.split('_');
  const [type, option] = splited.length === 2 ? [splited[1], splited[0]] : [splited[0], null];
  switch (type) {
    case FigureType.POLYANET:
      return { type: FigureType.POLYANET };
    case FigureType.SOLOON:
      return { type: FigureType.SOLOON, color: option?.toLowerCase() as SoloonColor };
    case FigureType.COMETH:
      return { type: FigureType.COMETH, direction: option?.toLowerCase() as ComethDirection };
    default:
      return null;
  }
}

const dwarPlanets = async (): Promise<void> => {
  const goalMap = await api.getGoalMap();
  for (let x = 0; x < goalMap.goal.length; x++) {
    const row = goalMap.goal[x]
    for (let y = 0; y < row.length; y++) {
      const cell = row[y];
      const parsed = parseCell(cell);
      if (parsed) {
        switch (parsed.type) {
          case FigureType.POLYANET:
            await api.drawPolyanets(x, y);
            break;
          case FigureType.SOLOON:
            await api.drawSoloons(x, y, parsed.color);
            break;
          case FigureType.COMETH:
            await api.drawComeths(x, y, parsed.direction);
            break;
        }
      }
    }
  }
}

dwarPlanets();