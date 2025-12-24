const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const { banUser, isBanned } = require("../utils/modmail");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("modmail-ban")
    .setDescription("Ban someone from the modmail system!")
    .addUserOption(opt =>
      opt.setName("user")
        .setDescription("User to ban from modmail")
        .setRequired(true)
    )
    .addStringOption(opt =>
      opt.setName("reason")
        .setDescription("Reason for the ban")
        .setRequired(false)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),

  async execute(interaction) {
    const user = interaction.options.getUser("user");
    const reason = interaction.options.getString("reason") || "No reason provided";

    if (await isBanned(user.id)) {
      return interaction.reply({
        content: `⚠️ **${user.tag}** is already banned from modmail.`,
        ephemeral: true
      });
    }

    await banUser(user.id, interaction.user.id, reason);

    await interaction.reply(`🚫 **${user.tag}** has been banned from modmail.\n📄 Reason: ${reason}`);
  }
};