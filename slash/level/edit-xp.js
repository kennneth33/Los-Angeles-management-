const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const db = require("../../utils/database");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("level-edit-xp")
    .setDescription("Edit someone's experience or level")
    .addUserOption(opt =>
      opt.setName("user")
        .setDescription("User to edit")
        .setRequired(true)
    )
    .addIntegerOption(opt =>
      opt.setName("xp")
        .setDescription("New XP amount")
        .setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

  async execute(interaction) {
    const user = interaction.options.getUser("user");
    const xp = interaction.options.getInteger("xp");

    await db.query(
      `INSERT INTO levels (user_id, guild_id, xp)
       VALUES ($1, $2, $3)
       ON CONFLICT (user_id, guild_id)
       DO UPDATE SET xp = $3`,
      [user.id, interaction.guild.id, xp]
    );

    interaction.reply(`✨ Updated **${user.tag}** to **${xp} XP**.`);
  }
};