import { Api } from './api';

const SQUARE_SIZE = 11;

const CROSS_OFFSET = 2;

const api = new Api({})

const dwarPlanets = async (): Promise<void> => {
  for (let y = 0; y < SQUARE_SIZE; y++) {
    for (let x = 0; x < SQUARE_SIZE; x++) {
      if (x >= CROSS_OFFSET && x < SQUARE_SIZE - CROSS_OFFSET) {
        if (x === y || SQUARE_SIZE - x - 1 === y) {
          await api.drawPolyanets(x, y)
          continue;
        }
      }
    }
  }
}

dwarPlanets();
