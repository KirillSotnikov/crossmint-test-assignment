import 'dotenv/config';

const CROSSMINT_CANDIDATE_ID = process.env.CROSSMINT_CANDIDATE_ID as string;
const RETRIES = process.env.RETRIES ? parseInt(process.env.RETRIES) : 3;
const RETRY_DELAY = process.env.RETRY_DELAY ? parseInt(process.env.RETRY_DELAY) : 1000 * 60; // 1 minute to avoid rate limiting
const CROSSMINT_API_URL = "https://challenge.crossmint.io/api";

if (!CROSSMINT_CANDIDATE_ID) {
  throw new Error('CROSSMINT_CANDIDATE_ID is not set');
}

export { CROSSMINT_CANDIDATE_ID, RETRIES, RETRY_DELAY, CROSSMINT_API_URL };