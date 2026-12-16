# Daisy B — Tarot & Direct Energy Readings

The website uses HTML, CSS and JavaScript, with a Vercel serverless API for question submissions. The previous HTML URL redirects to the new entry point. The AI chat additionally requires the serverless function described below.

The home page, lunar hub, and each topic are separate hash-routed views (for example, `/#philosophy` or `/#methodology`) rather than one continuous scrolling landing page. Navigation links switch views and return to the top of the selected page.

Translations live in the `translations` object in `app.js`. The gallery uses the public screenshots already in the repository; to add or replace screenshots, put the files in the repository and edit the `readingImages` list in `app.js`. Static hosting cannot discover newly added files automatically.

The donation button opens the existing Stripe link. Configure and verify the payment amounts available in Stripe separately; the site cannot change the checkout's settings or guarantee a €0 checkout.

## Question submissions on Vercel

Vercel automatically deploys `api/send-question.js` as `/api/send-question`. Configure these environment variables in the Vercel project before accepting submissions:

- `RESEND_API_KEY`: a private Resend API key.
- `QUESTION_RECIPIENT`: the private destination mailbox for question submissions. It is only read by the serverless function and is not included in the site source or page.
- `QUESTION_FROM_EMAIL`: a sender address verified with Resend.

Add the variables under **Vercel → Project Settings → Environment Variables**, select the production (and preview, if wanted) environments, then redeploy. The form sends the name, reply email, reading type, current-situation question, and proof attachment through Resend; the attachment is limited to 3 MB and supported image types or PDF. Delivery depends on correctly configured Resend credentials and a verified sender. Submission confirmation includes a mail-app fallback link.

The donation gate is a user confirmation, not payment verification. The server requires the proof attachment but does not independently verify a Stripe transaction. The endpoint applies same-origin checks, basic per-instance rate limiting, and attachment validation; configure additional rate limiting in Vercel or your edge provider for production abuse protection. Do not put mail credentials or the destination mailbox in browser code.

## Live assistant

The AI chat function is configured for Netlify. In the Netlify site environment settings, set the secret `ANTHROPIC_API_KEY` for the Functions runtime, then deploy. Optionally set `ANTHROPIC_MODEL` to an available Anthropic model; the default is `claude-sonnet-4-20250514`. The browser calls `/.netlify/functions/chat`; only that server-side function calls Anthropic. Never put a real API key in `app.js`, a committed file, or browser storage.

The function is public and incurs API costs. Before publishing, configure platform-level rate limiting or authentication and spending limits; a browser-side restriction is not sufficient. Messages are sent to Anthropic, so configure an appropriate privacy notice and do not send sensitive information. The conversation remains in browser memory until the page is reloaded. If the function or key is unavailable, the chat reports an error instead of pretending it received an AI response; the one-card draw and external links still work.

Run the serverless function tests with `node --test tests/*.test.js`. A plain static server cannot run serverless routes; use the Vercel or Netlify runtime or a compatible deployment to test real requests.
