# Daily Check-in Telegram Bot

A self-accountability bot that sends you random check-in nudges 3x a day and stores your replies in Google Sheets for analysis. Built with Google Apps Script + Telegram Bot API. No server needed.

## How it works

- **Morning nudge** (random between 8–9 AM) — set your goals for the day
- **Afternoon nudge** (random between 1–2 PM) — progress check
- **Night nudge** (random between 8–9 PM) — wrap up and plan tomorrow

Each check-in picks randomly from 7 messages so it never feels repetitive. Replies are stored in Google Sheets twice a day (3 PM and 11 PM) for later analysis.

## Tech stack

- **Google Apps Script** — runs the bot, no server or laptop needed
- **Telegram Bot API** — messaging
- **Google Sheets** — stores all replies with timestamps

## Setup

1. Create a Telegram bot via [@BotFather](https://t.me/BotFather) and save the bot token
2. Get your Telegram chat ID by messaging your bot then visiting:
   ```
   https://api.telegram.org/bot<YOUR_TOKEN>/getUpdates
   ```
3. Create a Google Sheet with a tab named exactly `CheckIns` and two column headers: `Date` and `Message`
4. Go to [script.google.com](https://script.google.com), create a new project, and paste the contents of `Code.gs`
5. At the top of the script, replace the three placeholders:
   ```js
   const BOT_TOKEN = "YOUR_BOT_TOKEN"
   const CHAT_ID = "YOUR_CHAT_ID"
   // and in storeReply():
   SpreadsheetApp.openByUrl("YOUR_GOOGLE_SHEET_URL")
   ```
6. Set up the following triggers under **Triggers** (clock icon):

   | Function | Trigger type | Time window |
   |---|---|---|
   | `morningNudge` | Day timer | 8 AM – 9 AM |
   | `afternoonNudge` | Day timer | 1 PM – 2 PM |
   | `nightNudge` | Day timer | 8 PM – 9 PM |
   | `storeReply` | Day timer | 3 PM – 4 PM |
   | `storeReply` | Day timer | 11 PM – 12 AM |

7. Run `morningNudge` manually and confirm the message arrives in Telegram
8. Run `storeReply` manually and confirm replies appear in the sheet

## Files

- `Code.gs` — main Apps Script file with all logic
