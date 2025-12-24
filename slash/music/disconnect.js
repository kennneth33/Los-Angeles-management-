const { SlashCommandBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("music-disconnect")
    .setDescription("Disconnect the bot from the voice channel"),

  async execute(interaction, client) {
    const queue = client.distube.getQueue(interaction.guild.id);
    if (!queue) return interaction.reply("❌ I'm not in a voice channel.");

    queue.stop();
    interaction.reply("👋 Disconnected from the voice channel.");
  }
};