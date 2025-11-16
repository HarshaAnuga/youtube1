import { google } from 'googleapis';
import dotenv from 'dotenv';
dotenv.config();

export function createOAuthClient() {
  const oauth2Client = new google.auth.OAuth2(
    process.env.CLIENT_ID,
    process.env.CLIENT_SECRET,
    `${process.env.BACKEND_URL || 'http://localhost:4000'}/auth/oauth2callback`
  );
  return oauth2Client;
}
