export const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || 'your-google-client-id-here'

// Instructions for setting up Google OAuth:
// 1. Go to Google Cloud Console (https://console.cloud.google.com/)
// 2. Create a new project or select existing one
// 3. Go to "APIs & Services" > "Credentials"
// 4. Click "Create Credentials" > "OAuth client ID"
// 5. Select "Web application"
// 6. Add authorized JavaScript origins: http://localhost:5174
// 7. Copy the Client ID and add it to your .env file as VITE_GOOGLE_CLIENT_ID
