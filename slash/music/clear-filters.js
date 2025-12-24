const { SlashCommandBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("music-clear-filters")
    .setDescription("Clear all audio filters"),

  async execute(interaction, client) {
    const queue = client.distube.getQueue(interaction.guild.id);
    if (!queue) return interaction.reply("❌ No music is playing.");

    queue.filters.clear();

    interaction.reply("🧹 Cleared all audio filters.");
  }
};