# Daisy B — Tarot & Direct Energy Readings

The website uses HTML, CSS and JavaScript, with Vercel Node.js serverless APIs for question submissions and AI chat. The previous HTML URL redirects to the new entry point.

The home page, lunar hub, and each topic are separate hash-routed views (for example, `/#philosophy` or `/#methodology`) rather than one continuous scrolling landing page. Navigation links switch views and return to the top of the selected page.

Translations live in the `translations` object in `app.js`. The gallery uses the public screenshots already in the repository; to add or replace screenshots, put the files in the repository and edit the `readingImages` list in `app.js`. Static hosting cannot discover newly added files automatically.

The donation button opens the existing Stripe link. Configure and verify the payment amounts available in Stripe separately; the site cannot change the checkout's settings or guarantee a €0 checkout.

## Question submissions on Vercel

Vercel automatically deploys `api/send-question.js` as `/api/send-question`. It accepts the form's native `multipart/form-data` upload, validates the mandatory image or PDF proof (up to 3 MB), and sends the question to `clenella@gmail.com` using Resend. Configure these environment variables in the Vercel project before accepting submissions:

- `RESEND_API_KEY`: a private Resend API key.
- `QUESTION_FROM_EMAIL`: a sender address accepted by Resend, such as `onboarding@resend.dev` before domain verification or `energytherapy@agraal.org` once verified on Resend.
- `QUESTION_SEND_CONFIRMATION`: optional; set to `true` to CC the sender on the submission email.

Add the variables under **Vercel → Project Settings → Environment Variables**, select the production (and preview, if wanted) environments, then redeploy. The destination is fixed to `clenella@gmail.com`; the form sends the name, reply email, reading type, current-situation question, and proof attachment through Resend. The attachment is limited to 3 MB and supported image types or PDF. Delivery depends on correctly configured Resend credentials and a sender accepted by Resend. Submission confirmation includes a mail-app fallback link.

The donation gate is a user confirmation, not payment verification. The server requires the proof attachment but does not independently verify a Stripe transaction. The endpoint applies same-origin checks, basic per-instance rate limiting, and attachment validation; configure additional rate limiting in Vercel or your edge provider for production abuse protection. Do not put mail credentials or the destination mailbox in browser code.

## Live assistant

Vercel automatically deploys `api/chat.js` as `/api/chat`. Set the secret `ANTHROPIC_API_KEY` in **Vercel → Project Settings → Environment Variables**, then redeploy. Optionally set `CLAUDE_MODEL` to an available Claude model; the default is `claude-sonnet-4-6`. The browser calls `/api/chat`; only the server-side function calls Anthropic. Missing-key and provider/request errors are returned to the chat UI as diagnostic messages. Never put a real API key in `app.js`, a committed file, or browser storage.

The function is public and incurs API costs. Before publishing, configure platform-level rate limiting or authentication and spending limits; a browser-side restriction is not sufficient. Messages are sent to Anthropic, so configure an appropriate privacy notice and do not send sensitive information. The conversation remains in browser memory until the page is reloaded. If the function or key is unavailable, the chat reports an error instead of pretending it received an AI response; the one-card draw and external links still work.

Run the serverless function tests with `node --test tests/*.test.js`. A plain static server cannot run serverless routes; use the Vercel or Netlify runtime or a compatible deployment to test real requests.
