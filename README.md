# Daisy B — Tarot & Direct Energy Readings

The website uses HTML, CSS and JavaScript. Serve this directory with any static host (or locally with `python3 -m http.server`) and open `index.html`. The previous HTML URL redirects to the new entry point. The AI chat additionally requires the serverless function described below.

The home page, lunar hub, and each topic are separate hash-routed views (for example, `/#philosophy` or `/#methodology`) rather than one continuous scrolling landing page. Navigation links switch views and return to the top of the selected page.

Translations live in the `translations` object in `app.js`. The gallery uses the public screenshots already in the repository; to add or replace screenshots, put the files in the repository and edit the `readingImages` list in `app.js`. Static hosting cannot discover newly added files automatically.

The donation button opens the existing Stripe link. Configure and verify the payment amounts available in Stripe separately; the site cannot change the checkout's settings or guarantee a €0 checkout.

## Live assistant

Deploy this repository to a Netlify site with Node.js 20 or newer. In the Netlify site environment settings, set the secret `ANTHROPIC_API_KEY` for the Functions runtime, then deploy. Optionally set `ANTHROPIC_MODEL` to an available Anthropic model; the default is `claude-sonnet-4-20250514`. The browser calls `/.netlify/functions/chat`; only that server-side function calls Anthropic. Never put a real API key in `app.js`, a committed file, or browser storage.

The function is public and incurs API costs. Before publishing, configure platform-level rate limiting or authentication and spending limits; a browser-side restriction is not sufficient. Messages are sent to Anthropic, so configure an appropriate privacy notice and do not send sensitive information. The conversation remains in browser memory until the page is reloaded. If the function or key is unavailable, the chat reports an error instead of pretending it received an AI response; the one-card draw and external links still work.

Run the function tests with `node --test tests/chat.test.js`. A plain static server cannot run the function; use the Netlify Functions runtime or a compatible deployment to test real requests.
