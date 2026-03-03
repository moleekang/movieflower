import NextAuth from "next-auth"
import Kakao from "next-auth/providers/kakao"
import Naver from "next-auth/providers/naver"
import Credentials from "next-auth/providers/credentials"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
  providers: [
    ...(process.env.AUTH_KAKAO_ID && process.env.AUTH_KAKAO_SECRET
      ? [Kakao({
          clientId: process.env.AUTH_KAKAO_ID,
          clientSecret: process.env.AUTH_KAKAO_SECRET,
        })]
      : []),
    ...(process.env.AUTH_NAVER_ID && process.env.AUTH_NAVER_SECRET
      ? [Naver({
          clientId: process.env.AUTH_NAVER_ID,
          clientSecret: process.env.AUTH_NAVER_SECRET,
        })]
      : []),
    Credentials({
      name: "credentials",
      credentials: {
        loginId: { label: "아이디", type: "text" },
        password: { label: "비밀번호", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.loginId || !credentials?.password) {
          return null
        }

        const loginId = credentials.loginId as string
        const password = credentials.password as string

        const user = await prisma.user.findUnique({
          where: { loginId },
        })

        if (!user || !user.password) {
          return null
        }

        const isPasswordValid = await bcrypt.compare(password, user.password)
        if (!isPasswordValid) {
          return null
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
        // Fetch role from DB since user object from adapter may not include it
        const dbUser = await prisma.user.findUnique({
          where: { id: user.id! },
          select: { role: true },
        })
        token.role = dbUser?.role ?? "user"
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string
        session.user.role = token.role as string
      }
      return session
    },
  },
})
