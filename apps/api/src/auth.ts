import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "@repo/db";

// Better Auth — staff (restaurant owners) only, email/password.
// Backed by the Prisma auth models (user/session/account/verification).
// Customers are anonymous (QR-based, no accounts), so no other providers here.
export const auth = betterAuth({
database: prismaAdapter(prisma, { provider: "postgresql" }),
  emailAndPassword: {
    enabled: true,
    // No email server yet in the walking skeleton — let a fresh owner in
    // immediately after sign-up. Verification is added with the mailer later.
    requireEmailVerification: false,
  },
  // The dashboard runs on a different origin; trust it for CORS + CSRF.
  trustedOrigins: [process.env.DASHBOARD_URL ?? "http://localhost:3000"],
});

export type Auth = typeof auth;
