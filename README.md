# Daisy B — Tarot & Direct Energy Readings

The website uses HTML, CSS and JavaScript, with Vercel Node.js serverless APIs for question submissions and AI chat. The previous HTML URL redirects to the new entry point.

The home page, lunar hub, and each topic are separate hash-routed views (for example, `/#philosophy` or `/#methodology`) rather than one continuous scrolling landing page. Navigation links switch views and return to the top of the selected page.

The initial viewport uses inline critical styles and system fonts; the full stylesheet is preloaded without blocking first paint. Hero artwork is prioritized, while lower-page artwork and reading examples are lazy-loaded in responsive WebP sizes. Static assets receive one-year immutable cache headers on Netlify and Vercel; the CSS and JavaScript URLs include a version query so deployments can invalidate cached copies. Both platforms deliver compressed text assets automatically when supported by the client.

Translations live in the `translations` object in `app.js`. The gallery uses the public screenshots already in the repository; to add or replace screenshots, put the files in the repository and edit the `readingImages` list in `app.js`. Static hosting cannot discover newly added files automatically.

The donation button opens the existing Stripe link. Configure and verify the payment amounts available in Stripe separately; the site cannot change the checkout's settings or guarantee a €0 checkout.

## Question submissions on Vercel

Vercel automatically deploys `api/send-question.js` as `/api/send-question`. It accepts the question form's JSON request and sends valid submissions to `business@agraal.org` using Resend. The form requires an email, a selected reading option, and a question; it does not collect payment proof or attachments. Configure these environment variables in the Vercel project before accepting submissions:

- `RESEND_API_KEY`: a private Resend API key.
- `QUESTION_FROM_EMAIL`: a sender address accepted by Resend, such as `onboarding@resend.dev` before domain verification or `energytherapy@agraal.org` once verified on Resend.
- `QUESTION_SEND_CONFIRMATION`: optional; set to `true` to CC the sender on the submission email.

Add the variables under **Vercel → Project Settings → Environment Variables**, select the production (and preview, if wanted) environments, then redeploy. The destination is fixed to `business@agraal.org`; the form sends the reply email, selected reading option, Stripe payment link, and current-situation question through Resend. Delivery depends on correctly configured Resend credentials and a sender accepted by Resend. Set `QUESTION_SEND_CONFIRMATION=true` to CC the sender on the submission email.

Stripe payment links are provided beside each reading option; payment status is not checked by the question endpoint. The endpoint applies same-origin checks, a hidden honeypot field, a 16 KB request limit, and basic per-instance rate limiting; configure additional rate limiting in Vercel or your edge provider for production abuse protection. Do not put mail credentials in browser code.

## Live assistant

Vercel automatically deploys `api/chat.js` as `/api/chat`. Set the secret `ANTHROPIC_API_KEY` in **Vercel → Project Settings → Environment Variables**, then redeploy. Optionally set `CLAUDE_MODEL` to an available Claude model; the default is `claude-sonnet-4-6`. The browser calls `/api/chat`; only the server-side function calls Anthropic. Missing-key and provider/request errors are returned to the chat UI as diagnostic messages. Never put a real API key in `app.js`, a committed file, or browser storage.

The function is public and incurs API costs. Before publishing, configure platform-level rate limiting or authentication and spending limits; a browser-side restriction is not sufficient. Messages are sent to Anthropic, so configure an appropriate privacy notice and do not send sensitive information. The conversation remains in browser memory until the page is reloaded. If the function or key is unavailable, the chat reports an error instead of pretending it received an AI response; the one-card draw and external links still work.

Run the serverless function tests with `node --test tests/*.test.js`. A plain static server cannot run serverless routes; use the Vercel or Netlify runtime or a compatible deployment to test real requests.
