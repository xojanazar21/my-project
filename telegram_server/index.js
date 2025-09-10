const express = require('express');
const fetch = require('node-fetch');

const app = express();
app.use(express.json());

const BOT_TOKEN = process.env.BOT_TOKEN;
if(!BOT_TOKEN){
  console.warn('WARNING: BOT_TOKEN not set in environment variables.');
}

const TELEGRAM_API = (method, body) => {
  return fetch(`https://api.telegram.org/bot${BOT_TOKEN}/${method}`, {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify(body)
  }).then(res => res.json());
};

// Basic webhook endpoint Telegram will POST updates to
app.post('/webhook', async (req, res) => {
  try {
    const update = req.body;
    // handle message updates
    if(update.message){
      const chatId = update.message.chat.id;
      const text = (update.message.text || '').toString();

      // Simple command handlers
      if(text === '/start'){
        await TELEGRAM_API('sendMessage', { chat_id: chatId, text: 'Assalom! Crypto Tap-2-Earn botga xush kelibsiz.' });
      } else if(text === '/help'){
        await TELEGRAM_API('sendMessage', { chat_id: chatId, text: 'Bu bot tap-to-earn demo. /start bilan boshlang.' });
      } else {
        // echo with a simple message and a hint
        await TELEGRAM_API('sendMessage', { chat_id: chatId, text: `Siz yozdingiz: ${text}\nBot hali demo rejimida.` });
      }
    }

    res.sendStatus(200);
  } catch (err) {
    console.error(err);
    res.sendStatus(500);
  }
});

// Health check
app.get('/', (req, res) => res.send('Telegram webhook server is running.'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});