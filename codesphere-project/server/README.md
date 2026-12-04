# CodeSphere API

The Express API stores contact submissions and newsletter consent records. Local development uses JSON files by default; production can use MongoDB Atlas. Contact submissions trigger an administrator email notification only when email notifications are configured. This API does not send newsletter or other marketing emails.

## Local setup

1. Install Node.js 20 or newer.
2. From this directory, run `npm install` to install the API dependencies.
3. Copy `.env.example` to `.env`. Local development defaults to JSON file storage and does not require MongoDB, Gmail or SMTP credentials.
4. Run `npm run dev` to start the API with Node's watch mode. It listens on `http://localhost:5000` by default.
5. Contact submissions are saved in `server/data/contact-messages.json`; newsletter addresses and consent are saved in `server/data/newsletter-subscribers.json`. These local files are ignored by Git.
6. From `codesphere-project`, set `VITE_API_URL=http://localhost:5000` in the frontend's local `.env`, then restart Vite.
7. Run `npm test` from this directory for the API tests.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NODE_ENV` | Use `production` on Render. Development defaults to local JSON storage. |
| `STORAGE_MODE` | `local` stores form records in JSON files; `mongodb` uses MongoDB. Defaults to `local` in development and `mongodb` otherwise. |
| `LOCAL_DATA_DIR` | Optional directory for local JSON data files. Defaults to `server/data`. |
| `ENABLE_EMAIL_NOTIFICATIONS` | Set to `true` to enable contact notification email. Defaults to `false` with local storage and `true` otherwise. |
| `PORT` | API port; Render supplies this automatically. |
| `MONGODB_URI` | Atlas connection string; required when `STORAGE_MODE=mongodb`. |
| `FRONTEND_ORIGINS` | Comma-separated exact browser origins, with no trailing slash. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE` | Required when email notifications are enabled. Use port 465 with `SMTP_SECURE=true`, or port 587 with `SMTP_SECURE=false` for STARTTLS. |
| `SMTP_USER`, `SMTP_PASS` | SMTP authentication credentials; required when email notifications are enabled. |
| `SMTP_FROM` | Verified sender address/name used for contact notifications. |
| `ADMIN_EMAIL` | Address that receives contact form notifications; required when email notifications are enabled. |

## Deploy with MongoDB Atlas, Render and Vercel

1. In MongoDB Atlas, create a project and cluster. Add a database user with a strong password and grant it only the access needed for the CodeSphere database. In **Network Access**, allow Render's outbound IP addresses if your Render plan provides static egress; otherwise use Atlas's documented IP allow-list option for your plan. Avoid opening access broadly unless the provider's deployment constraints require it.
2. In Atlas, choose **Connect → Drivers**, copy the Node.js connection string, replace the username, password and database name, and URL-encode special characters in the password. Store it only as `MONGODB_URI`.
3. Obtain SMTP credentials from your mail provider, verify the sender/domain required by that provider, and set `ENABLE_EMAIL_NOTIFICATIONS=true`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` and `SMTP_FROM`. Set `ADMIN_EMAIL` to the inbox that should receive contact notifications. Never put these credentials in Vercel or frontend variables.
4. In Render, create a **Web Service** from this repository. Set the **Root Directory** to `codesphere-project/server`, the **Build Command** to `npm install`, and the **Start Command** to `npm start`.
5. Add `NODE_ENV=production`, `STORAGE_MODE=mongodb`, `ENABLE_EMAIL_NOTIFICATIONS=true`, `MONGODB_URI`, `FRONTEND_ORIGINS`, all SMTP variables and `ADMIN_EMAIL` in Render's environment settings. `FRONTEND_ORIGINS` should contain the exact deployed Vercel origin, for example `https://your-site.vercel.app` (and any custom domain you use); do not include a path or trailing slash. Render supplies `PORT`.
6. Deploy the Render service and check `https://<your-service>.onrender.com/api/health`. It should return HTTP 200 and `"storage":"mongodb"`.
7. In Vercel, add `VITE_API_URL=https://<your-service>.onrender.com` to the frontend project's environment variables for the production environment, then redeploy the frontend. Add the same variable to Preview only if previews should use the API; add the corresponding preview origins to Render's `FRONTEND_ORIGINS` if needed.
8. Test the live contact and newsletter forms. Verify contact records and subscriber consent timestamps in Atlas, and check the administrator inbox/spam folder for contact notifications. Confirm invalid submissions are rejected and repeating a newsletter subscription returns the already-subscribed message.

In local storage mode, the API saves contact messages to `server/data/contact-messages.json` and returns success without sending email. With MongoDB storage and email notifications enabled, it saves a valid message before sending its notification. If SMTP fails, the API responds with an error explaining that the message was saved but the notification failed; the saved contact can be reviewed in Atlas.
