import { RETRIES, RETRY_DELAY } from "./config";


export const retrier = async <R>(fn: () => Promise<R>, retries: number = RETRIES): Promise<R> => {
    return fn().catch(async (error) => {
      if (retries > 0) {
        console.log('Waiting for retry... Retries left: ', retries);
        await new Promise(resolve => setTimeout(resolve, RETRY_DELAY));
        return retrier(fn, retries - 1);
      }
      throw error;
    });
}