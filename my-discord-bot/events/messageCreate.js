const { isBanned } = require("../utils/modmail");
require("dotenv").config();

module.exports = {
  name: "messageCreate",
  async execute(message, client) {
    if (message.author.bot) return;

    // Only handle DMs
    if (message.guild) return;

    // Check if banned
    if (await isBanned(message.author.id)) {
      return message.reply("🚫 You are banned from using modmail.");
    }

    const inboxChannel = client.channels.cache.get(process.env.MODMAIL_CHANNEL_ID);
    if (!inboxChannel) return;

    // Create a thread for this user if not exists
    let thread = inboxChannel.threads.cache.find(t => t.name === message.author.id);

    if (!thread) {
      thread = await inboxChannel.threads.create({
        name: message.author.id,
        autoArchiveDuration: 1440,
        reason: "New modmail ticket"
      });

      await thread.send({
        embeds: [{
          title: "📬 New Modmail Ticket",
          description: `User: **${message.author.tag}**\nID: ${message.author.id}`,
          color: 0x00aaff
        }]
      });
    }

    // Forward user message to thread
    await thread.send({
      embeds: [{
        author: { name: message.author.tag, icon_url: message.author.displayAvatarURL() },
        description: message.content,
        color: 0xffffff
      }]
    });
  }
};