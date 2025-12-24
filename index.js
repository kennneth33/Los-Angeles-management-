require("dotenv").config();
const { Client, Collection, GatewayIntentBits } = require("discord.js");
const fs = require("fs");

const client = new Client({
    intents: [GatewayIntentBits.Guilds]
});

client.commands = new Collection();

// Load slash commands (folder is empty for now)
const slashFiles = fs.readdirSync("./slash").filter(f => f.endsWith(".js"));
for (const file of slashFiles) {
    const command = require(`./slash/${file}`);
    client.commands.set(command.data.name, command);
}

client.on("interactionCreate", async interaction => {
    if (!interaction.isChatInputCommand()) return;

    const command = client.commands.get(interaction.commandName);
    if (!command) return;

    try {
        await command.execute(interaction, client);
    } catch (err) {
        console.error(err);
        await interaction.reply({ content: "Error executing command.", ephemeral: true });
    }
});

client.once("ready", () => {
    console.log(`Bot is online as ${client.user.tag}`);
});

client.login(process.env.TOKEN);