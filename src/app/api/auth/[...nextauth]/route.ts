import { apiform, apihead } from "@/lib/api";
import { type JwtPayload, jwtDecode } from "jwt-decode";
import NextAuth from "next-auth";
import type { NextAuthOptions, Session, User } from "next-auth";
import type { JWT } from "next-auth/jwt";
import CredentialsProvider from "next-auth/providers/credentials";

interface CustomUser extends User {
  id: string;
  email: string;
  accessToken: string;
  refreshToken: string;
}

interface CustomJWT extends JWT {
  id: string;
  email: string;
  accessToken: string;
  refreshToken: string;
}

interface CustomSession extends Session {
  user: {
    id: string;
    email: string;
  };
  accessToken: string;
  refreshToken: string;
}

interface TokenPayload extends JwtPayload {
  exp: number;
}

async function refreshAccessToken(refreshToken: string): Promise<{
  accessToken: string;
  refreshToken: string;
} | null> {
  console.log("refreshing access token");
  try {
    const response = await apihead.get("/refresh/", {
      headers: {
        Authorization: `Bearer ${refreshToken}`,
      },
    });

    const data = response.data;

    console.log("new access token", data.access_token);

    return {
      accessToken: data.access_token,
      refreshToken: data.refresh_token || refreshToken,
    };
  } catch (error) {
    console.error("Error refreshing access token:", error);
    return null;
  }
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials): Promise<CustomUser | null> {
        if (!credentials?.email || !credentials?.password) return null;

        const formData = new FormData();
        formData.append("username", credentials.email);
        formData.append("password", credentials.password);

        try {
          const { data } = await apiform.put("/login/", formData);

          if (data?.access_token && data?.refresh_token) {
            return {
              id: data.user_id?.toString() || "1",
              email: credentials.email,
              accessToken: data.access_token,
              refreshToken: data.refresh_token,
            };
          }

          return null;
        } catch (error) {
          console.error("Login error:", error);
          return null;
        }
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }): Promise<CustomJWT> {
      const now = Date.now() / 1000;

      // On first login
      if (user) {
        const u = user as CustomUser;
        return {
          ...token,
          id: u.id,
          email: u.email,
          accessToken: u.accessToken,
          refreshToken: u.refreshToken,
        };
      }

      const currentToken = token as CustomJWT;

      if (currentToken.accessToken) {
        const decoded = jwtDecode<TokenPayload>(currentToken.accessToken);

        if (decoded.exp < now) {
          console.log("Access token expired, refreshing...");

          const refreshed = await refreshAccessToken(currentToken.refreshToken);

          if (refreshed) {
            return {
              ...currentToken,
              accessToken: refreshed.accessToken,
              refreshToken: refreshed.refreshToken,
            };
          }
          console.log("Token refresh failed.");
        }
      }

      return currentToken;
    },

    async session({ session, token }): Promise<CustomSession> {
      const t = token as CustomJWT;

      return {
        ...session,
        user: {
          id: t.id,
          email: t.email,
        },
        accessToken: t.accessToken,
        refreshToken: t.refreshToken,
      };
    },
  },

  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
