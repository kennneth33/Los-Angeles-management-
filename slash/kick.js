const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("kick")
    .setDescription("Kick a member from the server")
    .addUserOption(option =>
      option
        .setName("user")
        .setDescription("The user to kick")
        .setRequired(true)
    )
    .addStringOption(option =>
      option
        .setName("reason")
        .setDescription("Reason for the kick")
        .setRequired(false)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers),

  async execute(interaction) {
    const targetUser = interaction.options.getUser("user");
    const reason = interaction.options.getString("reason") || "No reason provided";

    // Fetch guild member
    const member = await interaction.guild.members.fetch(targetUser.id).catch(() => null);

    if (!member) {
      return interaction.reply({
        content: "❌ I couldn't find that user in the server.",
        ephemeral: true
      });
    }

    // Check if bot can kick them
    if (!member.kickable) {
      return interaction.reply({
        content: "❌ I cannot kick this user. Their role is higher than mine or I lack permissions.",
        ephemeral: true
      });
    }

    // Check role hierarchy (staff can't kick higher roles)
    if (interaction.member.roles.highest.position <= member.roles.highest.position) {
      return interaction.reply({
        content: "❌ You cannot kick someone with an equal or higher role.",
        ephemeral: true
      });
    }

    try {
      await member.kick(reason);

      await interaction.reply({
        content: `✅ **${targetUser.tag}** has been kicked.\n📄 Reason: ${reason}`
      });

      // Optional: Logging hook (you can connect this later)
      // logModerationAction("kick", interaction.user, targetUser, reason);

    } catch (err) {
      console.error(err);
      return interaction.reply({
        content: "❌ Something went wrong while trying to kick this user.",
        ephemeral: true
      });
    }
  }
};