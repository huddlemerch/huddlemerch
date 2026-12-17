import "server-only";

/** The email form shows only when SIGNUP_URL is set. The page is built ahead of
 *  time, so rebuild (or restart `pnpm dev`) after changing it. */
export const SIGNUPS_OPEN = Boolean(process.env.SIGNUP_URL);
