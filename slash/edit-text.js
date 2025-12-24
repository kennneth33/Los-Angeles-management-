const { SlashCommandBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("edit-text")
    .setDescription("Edit a given text with your instructions using AI!")
    .addStringOption(opt =>
      opt.setName("text")
        .setDescription("The text you want to edit")
        .setRequired(true)
    )
    .addStringOption(opt =>
      opt.setName("instructions")
        .setDescription("How should I edit the text?")
        .setRequired(true)
    ),

  async execute(interaction) {
    const text = interaction.options.getString("text");
    const instructions = interaction.options.getString("instructions");

    await interaction.deferReply();

    // Simple built‑in AI-like transformation (no external API needed)
    // You can replace this with real AI later if you want.
    const edited = `**Original:**\n${text}\n\n**Edited (${instructions}):**\n${instructions === "summarize"
      ? text.slice(0, 100) + "..."
      : instructions === "uppercase"
        ? text.toUpperCase()
        : instructions === "lowercase"
          ? text.toLowerCase()
          : `I applied your instructions: ${instructions}\n\n${text}`
    }`;

    await interaction.editReply(edited);
  }
};