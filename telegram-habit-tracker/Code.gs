const BOT_TOKEN = "YOUR_BOT_TOKEN"
const CHAT_ID = "YOUR_CHAT_ID"
const SHEET_NAME = "CheckIns"

const morningMessages = [
    "☀️ gm gm what are we actually doing today... top 3 go 👇",
    "🌅 new day!! what's the plan bestie no skipping 🎯",
    "⚡ before you open anything... what are the 3 things for today??",
    "🫡 reporting for duty what are we conquering today",
    "🌤️ ok so what does winning today actually look like for you",
    "👊 gm!! 3 things. that's it. drop them.",
    "🚀 new day loading... what are we shipping today bestie"
]

const afternoonMessages = [
    "👀 hey still alive?? how are the goals looking rn",
    "🔄 ok real talk are you on track or do we need to adjust",
    "💬 afternoon check... crushing it or nah 😭",
    "☕ hey how's it going fr... goals still intact??",
    "🫠 ok so how bad is it... still on track??",
    "📍 checking in!! what's done what's still pending",
    "💀 halfway through the day... you good??"
]

const nightMessages = [
    "🌙 ok wrap up time what actually got done today",
    "✅ end of day fr fr... wins? and what's first thing tomorrow",
    "🛌 be honest what did you do today 😭 what's the move for tomorrow",
    "🌃 day's done!! what are we logging tonight",
    "😴 before you doom scroll... what got done today and what's tomorrow looking like",
    "🌙 ok spill... wins losses and tomorrow's top 3",
    "💤 closing out the day!! what happened and what's the plan for tmrw"
]

function sendMessage(text) {
    const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`
    UrlFetchApp.fetch(url, {
        method: "post",
        contentType: "application/json",
        payload: JSON.stringify({ chat_id: CHAT_ID, text: text })
    })
}

function getRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)]
}

function morningNudge() {
    const msg = getRandom(morningMessages)
    Logger.log("Message: " + msg)
    Logger.log("Length: " + msg.length)
    sendMessage(msg)
}
function afternoonNudge() {
    sendMessage(getRandom(afternoonMessages))
}

function nightNudge() {
    sendMessage(getRandom(nightMessages))
}

function storeReply() {
    const url = `https://api.telegram.org/bot${BOT_TOKEN}/getUpdates`
    const response = UrlFetchApp.fetch(url)
    const data = JSON.parse(response.getContentText())
    const results = data.result
    if (!results.length) return

    const sheet = SpreadsheetApp.openByUrl("YOUR_GOOGLE_SHEET_URL").getSheetByName(SHEET_NAME)
    const lastUpdate = PropertiesService.getScriptProperties().getProperty("lastUpdateId") || 0

    results.forEach(update => {
        if (update.update_id > lastUpdate && update.message && update.message.chat.id == CHAT_ID) {
            sheet.appendRow([
                new Date(),
                update.message.text
            ])
            PropertiesService.getScriptProperties().setProperty("lastUpdateId", update.update_id)
        }
    })
}