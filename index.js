// ---------------------------------
// index.js - main file
// ---------------------------------

const { Telegraf, Markup } = require('telegraf');
const fs = require('fs');

const {
    sendEveryDownload,
    CHANNEL_ID,
    OWNER_ID,
    BOT_TOKEN,
    DOWNLOADEDFILE,
    SENDFILE,
    CHANNEL_LINK
} = require("./constants");
const logger = require("./Logger");

const startApp = async () => {

    await logger.startup();
    const bot = new Telegraf(BOT_TOKEN);

    const handleDownload = (ctx) => {
        const userId = ctx.from.id;
        fs.readFile(DOWNLOADEDFILE, 'utf8', (err, data) => {
            if (err) {
                logger.log('Error reading file', { level: "error", error: err });
                return;
            }
            let downloadedUsers = [];
            try {
                downloadedUsers = data ? JSON.parse(data) : [];
            } catch (e) {
                logger.log('JSON parse error:', e, { level: "error", error: e });
                return;
            }

            if (!downloadedUsers.includes(userId)) {
                downloadedUsers.push(userId);

                fs.writeFile(DOWNLOADEDFILE, JSON.stringify(downloadedUsers, null, 2), (err) => {
                    if (err) {
                        logger.log('Error writing file:', err, { level: "error", error: err });
                    } else {
                        logger.log('User ID saved successfully.', { level: "info" });

                        if (sendEveryDownload) {
                            bot.telegram.sendMessage(
                                OWNER_ID,
                                `*📔User ${ctx.from.first_name}${ctx.from.last_name ? ` ${ctx.from.last_name}` : ''}* _(${userId})_ *subscribed and downloaded a file.*\nTotal downloads : *${downloadedUsers.length}*.`,
                                { parse_mode: 'Markdown' }
                            );
                        }
                    }
                });
            }
        });

        ctx.reply('✅Thanks for subscribing!\nYour file:');
        ctx.replyWithDocument({ source: SENDFILE });
    }
    bot.start(async (ctx) => {
        const userId = ctx.from.id;
        try {
            const chatMember = await ctx.telegram.getChatMember(+CHANNEL_ID, userId);
            if (chatMember && chatMember.status !== 'left' && chatMember.status !== 'kicked' && chatMember.status !== 'restricted') {
                handleDownload(ctx);
            } else {
                ctx.reply(
                    '❗️Please subscribe to our channel to download the file',
                    Markup.inlineKeyboard([
                        [
                            Markup.button.url('Telegram', CHANNEL_LINK),
                            // Markup.button.url('Instagram', '')
                        ],
                        [
                            Markup.button.callback('Check subscription✅', 'check_subscription')
                        ]
                    ])
                );
            }
        } catch (error) {
            logger.log(error, { level: "error", error: error });
            ctx.reply('❌Error occurred, please try again.');
        }
    });

    bot.command('getStats', (ctx) => {
        const userId = ctx.from.id;
        if (userId !== +OWNER_ID) return;

        fs.readFile(DOWNLOADEDFILE, 'utf8', (err, data) => {
            if (err) {
                logger.log('Error reading file:', err, { level: "error", error: err });
                return ctx.reply('❌ Error reading stats');
            }
            try {
                const downloadedUsers = JSON.parse(data);
                const totalDownloads = downloadedUsers.length;
                ctx.replyWithMarkdown(
                    `📊 *Bot statistics:*\n\n` +
                    `👥 Unique users: *${totalDownloads}*\n` +
                    `📥 Total downloads: *${totalDownloads}*`
                );
            } catch (e) {
                logger.log('JSON parse error:', e, { level: "error", error: e });
                ctx.reply('❌ Error parsing stats');
            }
        });
    });

    bot.action('check_subscription', async (ctx) => {
        const userId = ctx.from.id;

        try {
            const chatMember = await ctx.telegram.getChatMember(+CHANNEL_ID, userId);

            if (chatMember && chatMember.status !== 'left' && chatMember.status !== 'kicked' && chatMember.status !== 'restricted') {
                handleDownload(ctx);
            } else {
                ctx.reply(
                    '❌You haven\'t subscribed to our channel yet. Please subscribe to receive the file.',
                    Markup.inlineKeyboard([
                        [
                            Markup.button.url('Telegram', CHANNEL_LINK),
                            // Markup.button.url('Instagram', '')
                        ],
                        [
                            Markup.button.callback('Check subscription✅', 'check_subscription')
                        ]
                    ])
                );
            }
        } catch (error) {
            logger.log(error, { level: "error", error: error });
            ctx.reply('❌Error occurred, please try again.');
        }
    });

    bot.launch();

    process.once('SIGINT', () => bot.stop('SIGINT'));
    process.once('SIGTERM', () => bot.stop('SIGTERM'));
};

startApp();