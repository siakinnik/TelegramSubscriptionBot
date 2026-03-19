# Telegram Subscription Bot by siakinnik

A simple Telegram bot built with [Telegraf](https://telegraf.js.org/) that allows users to download a file **only after subscribing to a channel**. Includes a custom logging system and optional admin notifications.

---

## Features

- Subscription check before file download  
- Download statistics (unique users)  
<!-- - 🧾 Custom logging system with levels (`debug`, `info`, `warn`, `error`, `critical`)   -->
- File-based storage (JSON)  
- Optional owner notifications on each download  

---

## Tech Stack

- Node.js  
- Telegraf (Telegram Bot API)  
- FS (file system)  
- dotenv  

---

## Project Structure

``` structure
.
├── index.js        # Main bot logic
├── Logger.js       # Custom logging system
├── constants.js    # Config & environment variables
├── .env            # Environment variables (not included)
├── logs/           # Log files
├── data/           # Stored user data
└── files/          # Files to be sent to users
```

---

## Installation

```bash
git clone https://github.com/siakinnik/TelegramSubscriptionBot.git
cd TelegramSubscriptionBot
npm install
```

---

## 🔐 Environment Variables

Create a `.env` file in the root folder with the following variables:

```env
BOT_TOKEN=your_bot_token          # Telegram bot token
CHANNEL_ID= your_channel          # Telegram channel ID, not username, starts with -100 
OWNER_ID=123456789                # Your Telegram user ID
DOWNLOADED_FILE=./data/downloads.json  # JSON file to store users
SENDFILE=./files/file.pdf        # File to send to users
CHANNEL_LINK=https://t.me/your_channel # Link to your Telegram channel
```

> **Important:** Do **not** upload `.env` to GitHub. Add it to `.gitignore`.

---

## constants.js

`constants.js` imports environment variables and contains basic config:

```javascript
require("dotenv").config();

const sendEveryDownload = false; // Notify owner on every download

const BOT_TOKEN = process.env.BOT_TOKEN;
const CHANNEL_ID = process.env.CHANNEL_ID;
const OWNER_ID = process.env.OWNER_ID;
const DOWNLOADEDFILE = process.env.DOWNLOADED_FILE;
const SENDFILE = process.env.SENDFILE;
const CHANNEL_LINK = process.env.CHANNEL_LINK;

module.exports = {
    sendEveryDownload,
    CHANNEL_ID,
    OWNER_ID,
    BOT_TOKEN,
    DOWNLOADEDFILE,
    SENDFILE,
    CHANNEL_LINK
};
```

---

## ▶️ Run the bot

```bash
node index.js
```

---

## 📊 Commands

| Command      | Description                          |
|--------------|--------------------------------------|
| /start       | Start bot & check subscription       |
| /getStats    | Show unique downloads (owner only)   |

---

## 🧾 Logging

The bot uses a **custom Logger**:

- Supports multiple levels (`debug`, `info`, `warn`, `error`, `critical`)  
- Outputs to console with colors  
- Writes logs to files with rotation  
- Optional Telegram notifications for logs  

---

## Notes

- Users are stored in a JSON file (`downloads.json`) — suitable only for small-scale projects  
- For production or high traffic, consider replacing JSON storage with a database (SQLite, Redis, PostgreSQL)  
- `.env` and `logs/` folders are ignored in `.gitignore`  

---

## Possible Improvements

- [ ] Replace JSON storage with a database  
- [ ] Add rate limiting  
- [ ] Better error handling  
- [ ] Docker support for deployment  

---

## 📄 License

MIT
