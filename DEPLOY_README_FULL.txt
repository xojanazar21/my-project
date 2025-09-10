
FULL DEPLOY GUIDE — Website + Telegram bot (read carefully)

IMPORTANT SECURITY NOTE:
- Do NOT hard-code your Telegram bot token into files you commit publicly.
- Use environment variables in your host (Railway, Render, Heroku, Replit) named BOT_TOKEN.
- You provided a token in chat, but I will NOT store it in the repository. Set it in hosting settings.

1) Website (Netlify)
- The site files are in: Crypto Coin Tap-2-Earn/Tap-2-Earn (already prepared).
- Deploy to Netlify:
  a) Create a new site (drag & drop the site folder contents, or connect a git repo).
  b) If the site is static, Netlify will publish the folder defined in netlify.toml.
  c) Your requested URL will be a Netlify subdomain, but to use 'uzbekg.netlify.app' you must set that as your site's custom domain in Netlify settings (or the subdomain assigned may differ).
  d) If you want the exact host 'uzbekg.netlify.app', create the Netlify site and then set the site name to 'uzbekg' in Site settings -> Site details -> Change site name (if available).

2) Telegram Bot Server (Express) — deploy on Railway/Render/Heroku/Replit
- Server folder: /telegram_server
- Steps (Railway example):
  a) Create new project from GitHub or deploy using Docker/Node.
  b) Set environment variable BOT_TOKEN to your bot token.
  c) Deploy. Note the public HTTPS URL, e.g. https://your-app.up.railway.app
  d) Register the webhook with Telegram (replace <TOKEN> and <URL>):
     curl "https://api.telegram.org/bot<TOKEN>/setWebhook?url=<URL>/webhook"
     Example:
     curl "https://api.telegram.org/bot8409480285:AAHaXv4aKv568WAHsLYHwx02WR3XcOUIdPA/setWebhook?url=https://your-app.up.railway.app/webhook"
  e) After setWebhook returns ok:true, Telegram will forward updates to your /webhook endpoint.

3) Notes about Netlify + Bot interplay
- Netlify serves the static site. Telegram webhook must point to a reachable HTTPS server (not Netlify static site).
- On the site you can add links/buttons to the bot: t.me/<your_bot_username>.

4) Quick test commands (once server running and webhook set):
- /start — bot replies with a greeting.
- Any text — bot echoes it with a message.

5) If you want me to:
- Inject sample webhook setup command into a deploy script (but I cannot call Telegram API from here).
- Create a small "Connect bot" page in the website that opens the Telegram link.

Security reminder:
- If you share the token publicly, anyone can control your bot. Consider rotating the token via BotFather if this token was exposed.

