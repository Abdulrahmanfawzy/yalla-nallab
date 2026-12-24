import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { loginOwner } from "./features/auth/api/auth.api"

 
export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
    
      credentials: {
        identifier: {},
        password: {},
      },
      authorize: async (credentials) => {
     
          
if (
  typeof credentials.identifier !== "string" ||
  typeof credentials.password !== "string"
) {
  return null;
}

        const loginOwnerRes = await loginOwner({
            identifier: credentials.identifier,
            password: credentials.password
        });

  const user = { ...loginOwnerRes.data.user,
            id: String(loginOwnerRes.data.user.id),
            accessToken: loginOwnerRes.data.token,
           };

 
        
        return user
      },
    }),
   
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.accessToken = user.accessToken;
      }
      return token;
    },
    async session({ session, token }) {
      if (token.id) {
        session.user.id = token.id;
    
      }
      return session;
    }
  }
})