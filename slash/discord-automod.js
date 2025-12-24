const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("discord-automod")
    .setDescription("Manage Discord AutoMod rules")
    .addSubcommand(sub =>
      sub.setName("create")
        .setDescription("Create a new AutoMod rule")
        .addStringOption(opt =>
          opt.setName("keyword")
            .setDescription("Keyword to block")
            .setRequired(true)
        )
        .addStringOption(opt =>
          opt.setName("name")
            .setDescription("Rule name")
            .setRequired(true)
        )
    )
    .addSubcommand(sub =>
      sub.setName("delete")
        .setDescription("Delete an AutoMod rule")
        .addStringOption(opt =>
          opt.setName("rule-id")
            .setDescription("ID of the rule to delete")
            .setRequired(true)
        )
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),

  async execute(interaction) {
    const sub = interaction.options.getSubcommand();

    if (sub === "create") {
      const keyword = interaction.options.getString("keyword");
      const name = interaction.options.getString("name");

      try {
        const rule = await interaction.guild.autoModerationRules.create({
          name,
          creatorId: interaction.user.id,
          enabled: true,
          eventType: 1, // MESSAGE_SEND
          triggerType: 1, // KEYWORD
          triggerMetadata: { keywordFilter: [keyword] },
          actions: [{ type: 1 }] // BLOCK_MESSAGE
        });

        await interaction.reply(`✅ Created AutoMod rule **${name}** blocking keyword: \`${keyword}\``);
      } catch (err) {
        console.error(err);
        await interaction.reply({ content: "❌ Failed to create rule.", ephemeral: true });
      }
    }

    if (sub === "delete") {
      const ruleId = interaction.options.getString("rule-id");

      try {
        const rule = await interaction.guild.autoModerationRules.fetch(ruleId);
        await rule.delete();
        await interaction.reply(`🗑️ Deleted AutoMod rule: **${rule.name}**`);
      } catch (err) {
        console.error(err);
        await interaction.reply({ content: "❌ Failed to delete rule.", ephemeral: true });
      }
    }
  }
};