import { createApiApp } from '../src/server/apiApp';

/**
 * Vercel Serverless Function Entry Point (/api/*)
 * Exports the Express application directly without starting a persistent HTTP listener.
 */
const app = createApiApp();

export default app;
