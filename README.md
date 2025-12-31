# Investor's New Year 2026 Telegram Bot 🎊📈

A Telegram bot that sends randomized investment-themed New Year wishes to users. The bot tracks user requests and changes its tone based on how many wishes each user has requested.

## Features

✨ **Smart Randomization**: Never sends the same wish twice until all wishes have been exhausted  
📊 **Request Tracking**: Monitors how many wishes each user has requested  
🎭 **Dynamic Responses**: Changes tone from generous to humorous as users request more wishes  
⚡ **Reply Keyboard**: Persistent "Get a Wish!" button for easy interaction  
🛑 **Daily Limits**: Prevents spam with a 10-wish daily limit per user

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Telegraf (Telegram Bot Framework)
- **Storage**: Local JSON file for wishes, in-memory Map for user tracking

## Setup Instructions

### 1. Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- A Telegram account

### 2. Create Your Bot

1. Open Telegram and search for `@BotFather`
2. Send `/newbot` command
3. Follow the instructions to create your bot
4. Copy the bot token you receive

### 3. Installation

```bash
# Install dependencies
npm install
```

### 4. Configuration

1. Copy the example environment file:
```bash
cp .env.example .env
```

2. Edit `.env` and add your credentials:
```
BOT_TOKEN=your_actual_bot_token_here
CHANNEL_LINK=https://t.me/your_channel_or_video
```

### 5. Run the Bot

```bash
# Production mode
npm start

# Development mode (with auto-reload)
npm run dev
```

## How It Works

### User Request Flow

1. **1st Request**: Sends a random wish immediately
2. **2nd Request**: "Whoa, you've already got one! Greedy, aren't we? Fine, here is your second one..."
3. **3rd Request**: "Three? Well, only because it's New Year's..."
4. **4th-9th Requests**: Random humorous/greedy prompts
5. **10th Request**: "You are being really greedy now! This is the last one for today..."
6. **11th+ Requests**: Stops sending wishes, redirects to your channel

### Commands

- `/start` - Initialize the bot and get welcome message
- `/help` - Get usage instructions
- Click "✨ Get a Wish!" button to receive wishes

## Customization

### Adding More Wishes

Edit `wishes.json` to add more investment-themed wishes:

```json
[
  "May your portfolio grow 100% in 2026! 📈",
  "Your new wish here...",
  ...
]
```

### Modifying Greedy Prompts

Edit the `greedyPrompts` array in `bot.js` to customize responses for requests 4-9.

### Changing Request Limits

Modify the conditional logic in the `bot.hears('✨ Get a Wish!')` handler in `bot.js`.

## Project Structure

```
bot-whishes/
├── bot.js              # Main bot logic
├── wishes.json         # Database of wishes
├── package.json        # Node.js dependencies
├── .env.example        # Environment variables template
├── .env               # Your actual credentials (git-ignored)
├── .gitignore         # Git ignore rules
└── README.md          # This file
```

## Technical Details

### Data Persistence

- **User Data**: Stored in-memory using a `Map` object (resets on bot restart)
- **Wishes**: Loaded from `wishes.json` file
- For production use with persistent data, consider integrating a database (MongoDB, PostgreSQL, etc.)

### Wish Randomization Logic

1. Tracks which wishes have been sent to each user
2. Only selects from un-sent wishes
3. Resets the sent wishes list when all wishes are exhausted
4. Ensures no repeats until all wishes are seen

## Deployment

For production deployment, consider:

1. **Cloud Hosting**: Deploy to services like:
   - Heroku
   - DigitalOcean
   - AWS EC2
   - Google Cloud Platform

2. **Process Management**: Use PM2 for process management:
```bash
npm install -g pm2
pm2 start bot.js --name "investor-bot"
```

3. **Database**: Integrate a real database for persistent user data:
   - MongoDB with mongoose
   - PostgreSQL with pg
   - SQLite for simple deployments

## Troubleshooting

### Bot doesn't respond
- Check if BOT_TOKEN is correct in `.env`
- Ensure the bot is running (`npm start`)
- Verify internet connection

### Wishes repeat immediately
- Check if `wishes.json` has at least a few wishes
- Restart the bot if needed

### Environment variables not loading
- Make sure `.env` file exists in the root directory
- Verify the file is named exactly `.env` (not `.env.txt`)

## License

ISC

## Support

For issues or questions, please create an issue in the repository or contact the developer.

---

**Happy New Year 2026! May your investments prosper! 📈🎊**
