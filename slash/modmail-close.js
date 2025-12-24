const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("modmail-close")
    .setDescription("Close this modmail ticket")
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),

  async execute(interaction) {
    const thread = interaction.channel;

    if (!thread.isThread()) {
      return interaction.reply({ content: "❌ This command must be used inside a modmail thread.", ephemeral: true });
    }

    await thread.send("🗃️ Ticket closed by staff.");
    await interaction.reply({ content: "Ticket closed.", ephemeral: true });

    setTimeout(() => thread.setArchived(true), 2000);
  }
};