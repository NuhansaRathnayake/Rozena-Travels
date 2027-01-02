import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Facebook from "next-auth/providers/facebook";
import { createHash } from "node:crypto";

/**
 * Guest sign-in for the review form (Google and Facebook).
 * A provider is switched on only when its keys are set in the environment:
 *   AUTH_GOOGLE_ID / AUTH_GOOGLE_SECRET      AUTH_FACEBOOK_ID / AUTH_FACEBOOK_SECRET
 * Sessions are signed cookies (no database). AUTH_SECRET is used to sign them; if it isn't set, a
 * secret is derived from the Blob token so nothing extra has to be configured.
 */
const has = (id?: string, secret?: string) => Boolean(id && secret);

const defs = [
  { id: "google", label: "Google", on: has(process.env.AUTH_GOOGLE_ID, process.env.AUTH_GOOGLE_SECRET), make: () => Google({ authorization: { params: { scope: "openid profile" } } }) },
  { id: "facebook", label: "Facebook", on: has(process.env.AUTH_FACEBOOK_ID, process.env.AUTH_FACEBOOK_SECRET), make: () => Facebook({ authorization: { params: { scope: "public_profile" } } }) },
] as const;

export const activeProviders = () => defs.filter((d) => d.on).map((d) => ({ id: d.id, label: d.label }));

const secret = () =>
  process.env.AUTH_SECRET ||
  (process.env.BLOB_READ_WRITE_TOKEN ? createHash("sha256").update(`rozena-auth:${process.env.BLOB_READ_WRITE_TOKEN}`).digest("hex") : process.env.NODE_ENV !== "production" ? "local-dev-secret-not-for-production" : undefined);

/** Sign-in is required to post once at least one provider is configured and there is a secret to sign sessions with. */
export const authRequired = () => activeProviders().length > 0 && Boolean(secret());

declare module "next-auth" {
  interface Session {
    prov?: string;
    user: { id?: string; name?: string | null; email?: string | null; image?: string | null };
  }
}

export const { handlers, auth } = NextAuth({
  providers: defs.filter((d) => d.on).map((d) => d.make()),
  secret: secret(),
  session: { strategy: "jwt", maxAge: 60 * 60 * 24 * 30 },
  trustHost: true,
  // a cancelled or failed sign-in lands back on the home page (the review form explains), not on a plain error page
  pages: { error: "/" },
  callbacks: {
    jwt({ token, account }) {
      if (account) {
        token.sub = account.providerAccountId;
        (token as Record<string, unknown>).prov = account.provider;
      }
      return token;
    },
    session({ session, token }) {
      session.user.id = token.sub as string;
      session.prov = (token as Record<string, unknown>).prov as string | undefined;
      return session;
    },
  },
});

/** A stable, private id for one account: used to allow one review each. Never sent to the browser. */
export const ownerId = (provider: string, sub: string) => createHash("sha256").update(`${provider}:${sub}:${secret() ?? ""}`).digest("hex").slice(0, 32);
