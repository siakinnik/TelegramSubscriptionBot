// --------------------------
// constants.js - constants for this project
// --------------------------

// Dependencies
require("dotenv").config();

// if you have not that much traffic and want to recieve a notification 
// every time someone downloads the file - you can set it to true.
const sendEveryDownload = false;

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