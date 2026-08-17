import { createAuthClient } from "better-auth/react";

// The auth API lives on the Express app (a different origin than the dashboard).
// All session/sign-in/sign-up calls go there with credentials (cookies).
const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export const authClient = createAuthClient({
  baseURL: `${apiUrl}/api/auth`,
});

export const { signIn, signUp, signOut, useSession } = authClient;
