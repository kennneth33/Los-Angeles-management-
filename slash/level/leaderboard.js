const { SlashCommandBuilder } = require("discord.js");
const db = require("../../utils/database");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("level-leaderboard")
    .setDescription("Check the leveling leaderboard of this server!"),

  async execute(interaction) {
    await interaction.deferReply();

    try {
      const result = await db.query(
        "SELECT user_id, xp FROM levels WHERE guild_id = $1 ORDER BY xp DESC LIMIT 10",
        [interaction.guild.id]
      );

      if (result.rows.length === 0) {
        return interaction.editReply("📉 No leaderboard data found.");
      }

      const leaderboard = await Promise.all(result.rows.map(async (row, i) => {
        const user = await interaction.guild.members.fetch(row.user_id).catch(() => null);
        const name = user ? user.user.tag : `Unknown (${row.user_id})`;
        return `**#${i + 1}** — ${name} • ${row.xp} XP`;
      }));

      await interaction.editReply({
        embeds: [{
          title: "🏆 Level Leaderboard",
          description: leaderboard.join("\n"),
          color: 0x00ffcc
        }]
      });

    } catch (err) {
      console.error(err);
      await interaction.editReply("❌ Failed to fetch leaderboard.");
    }
  }
};