import dotenv from "dotenv";
dotenv.config();

export const config = {
  port: process.env.PORT || 3000,
  database: {
    url: process.env.DATABASE_URL!,
  },
  google: {
    clientId: process.env.GOOGLE_CLIENT_ID!,
    clientSecret: process.env.GOOGLE_SECRET_ID!,
    callbackUrl:
      process.env.GOOGLE_CALLBACK_URL! ||
      "http://localhost:3000/api/auth/google/callback",
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'jokoprabayar'
  },
};
