import NextAuth from "next-auth"
import GitHubProvider from "next-auth/providers/github"
import mongoose from "mongoose"
import User from "@/models/User"
import Payment from "@/models/Payment"

export const authOptions = {
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
  ],
  callbacks: {
  async signIn({ user, account, profile, email, credentials }) {
    if (account.provider === "github") {
      // connect to database
      const client = await mongoose.connect("mongodb://localhost:27017/chais")
      //Check if user already exists
      const currentuser=User.findOne({email:email});
      if(!currentuser){
        //if not create a new user
          const newUser=new User({
          email:email,
          username:email.split("@")[0],
        })
        await newUser.save()
        user.name=newUser.username;
      }else{
        user.name=currentuser.username
      }
      return true;
    }
}
}}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }