const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const { clearUser, isBanned } = require("../utils/modmail");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("modmail-clear")
    .setDescription("Clear a user's modmail ban or history")
    .addUserOption(opt =>
      opt.setName("user")
        .setDescription("User to clear")
        .setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),

  async execute(interaction) {
    const user = interaction.options.getUser("user");

    if (!(await isBanned(user.id))) {
      return interaction.reply({
        content: `ℹ️ **${user.tag}** is not banned from modmail.`,
        ephemeral: true
      });
    }

    await clearUser(user.id);

    await interaction.reply(`🧹 Cleared modmail ban/history for **${user.tag}**.`);
  }
};