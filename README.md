# Tale-Treasury

## Google sign-in setup

The app uses Google Identity Services to sign users in with a Google account. It does not request access to Gmail inboxes.

1. In Google Cloud Console, configure the OAuth consent screen and create an OAuth 2.0 **Web application** client.
2. Add the frontend origin to **Authorized JavaScript origins** (for local development, `http://localhost:5173`; add your deployed frontend origin too). Add test users if the consent screen is still in testing.
3. Use the same OAuth client ID in `frontend/.env` as `VITE_GOOGLE_CLIENT_ID` and in `backend/.env` as `GOOGLE_CLIENT_ID`.
4. Configure the other backend environment variables from `backend/.env.example`, including `CLIENT_URL` for the deployed frontend origin, and frontend variables from `frontend/.env.example`. Do not commit `.env` files.
5. Restart both development servers after changing environment variables.

The backend verifies Google's ID token against `GOOGLE_CLIENT_ID` and only signs in accounts with a verified email address.

If the system DNS resolver refuses a MongoDB Atlas SRV lookup, the backend retries that lookup using Google Public DNS (`8.8.8.8`, `8.8.4.4`). This fallback applies only to the backend process.

Story generation uses Groq's `openai/gpt-oss-20b` model by default. Set `GROQ_MODEL` in `backend/.env` to another model enabled for your Groq account if needed.

## Deployment

The backend is configured for Render in `render.yaml`; the frontend is configured for Vercel in `frontend/vercel.json`.

1. Push this repository to GitHub, then create a Render Blueprint from the repository. Render will create the API service from the `backend` directory and prompt for the environment values marked `sync: false`.
2. In MongoDB Atlas, allow the Render service's outbound IP addresses under **Network Access**. Avoid allowing all IP addresses for a production deployment.
3. Deploy the frontend to Vercel with `frontend` as the root directory, `npm run build` as the build command, and `dist` as the output directory.
4. Set `VITE_API_URL` in Vercel to the Render service URL ending in `/api`, and set `VITE_GOOGLE_CLIENT_ID` to the same client ID used by the Render backend.
5. Set `CLIENT_URL` on Render to the deployed Vercel origin (for example, `https://your-app.vercel.app`). Add that origin to the Google OAuth client's **Authorized JavaScript origins**, then redeploy both services.

Keep all API keys and connection strings in the hosting providers' environment settings; never put them in the repository.