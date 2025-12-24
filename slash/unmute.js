const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("unmute")
        .setDescription("Unmute a member")
        .addUserOption(option =>
            option.setName("user")
                .setDescription("User to unmute")
                .setRequired(true)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),

    async execute(interaction) {
        const user = interaction.options.getUser("user");
        const member = await interaction.guild.members.fetch(user.id);

        const muteRole = interaction.guild.roles.cache.find(r => r.name === "Muted");

        if (!muteRole) {
            return interaction.reply({ content: "❌ No 'Muted' role found.", ephemeral: true });
        }

        await member.roles.remove(muteRole);
        await interaction.reply(`🔊 Unmuted **${user.tag}**`);
    }
};