const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const db = require("../../utils/database");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("level-reset-leaderboard")
    .setDescription("Reset this server's leveling leaderboard")
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

  async execute(interaction) {
    await interaction.deferReply({ ephemeral: true });

    try {
      await db.query(
        "DELETE FROM levels WHERE guild_id = $1",
        [interaction.guild.id]
      );

      await interaction.editReply("🗑️ The leveling leaderboard has been reset for this server.");
    } catch (err) {
      console.error(err);
      await interaction.editReply("❌ Failed to reset leaderboard.");
    }
  }
};