const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("modmail-reply")
    .setDescription("Reply to a user's modmail ticket")
    .addStringOption(opt =>
      opt.setName("message")
        .setDescription("Your reply")
        .setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),

  async execute(interaction, client) {
    const replyText = interaction.options.getString("message");
    const thread = interaction.channel;

    // Thread name = user ID
    const userId = thread.name;
    const user = await client.users.fetch(userId).catch(() => null);

    if (!user) {
      return interaction.reply({ content: "❌ Cannot find the user.", ephemeral: true });
    }

    // Send DM to user
    await user.send({
      embeds: [{
        title: "📨 Staff Reply",
        description: replyText,
        color: 0x00ff99
      }]
    });

    // Log reply in thread
    await thread.send({
      embeds: [{
        author: { name: interaction.user.tag, icon_url: interaction.user.displayAvatarURL() },
        description: replyText,
        color: 0x00ff99
      }]
    });

    await interaction.reply({ content: "📤 Reply sent.", ephemeral: true });
  }
};