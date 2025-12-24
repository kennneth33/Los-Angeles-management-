const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("music-apply-filter")
    .setDescription("Apply an audio filter to the music")
    .addStringOption(opt =>
      opt.setName("filter")
        .setDescription("Choose a filter")
        .setRequired(true)
        .addChoices(
          { name: "Bass Boost", value: "bassboost" },
          { name: "Nightcore", value: "nightcore" },
          { name: "Vaporwave", value: "vaporwave" },
          { name: "8D", value: "8d" }
        )
    ),

  async execute(interaction, client) {
    const filter = interaction.options.getString("filter");

    const queue = client.distube.getQueue(interaction.guild.id);
    if (!queue) return interaction.reply("❌ No music is playing.");

    queue.filters.add(filter);

    interaction.reply(`🎧 Applied filter: **${filter}**`);
  }
};