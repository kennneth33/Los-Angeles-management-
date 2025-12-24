const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("mute")
        .setDescription("Mute a member")
        .addUserOption(option =>
            option.setName("user")
                .setDescription("User to mute")
                .setRequired(true)
        )
        .addStringOption(option =>
            option.setName("reason")
                .setDescription("Reason for the mute")
                .setRequired(false)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),

    async execute(interaction) {
        const user = interaction.options.getUser("user");
        const reason = interaction.options.getString("reason") || "No reason provided";

        const member = await interaction.guild.members.fetch(user.id);
        const muteRole = interaction.guild.roles.cache.find(r => r.name === "Muted");

        if (!muteRole) {
            return interaction.reply({ content: "❌ No 'Muted' role found.", ephemeral: true });
        }

        await member.roles.add(muteRole, reason);
        await interaction.reply(`🔇 Muted **${user.tag}** for: ${reason}`);
    }
};