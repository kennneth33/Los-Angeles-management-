const { REST, Routes } = require("discord.js");
const fs = require("fs");
require("dotenv").config();

const commands = [];
const slashFiles = fs.readdirSync("./slash").filter(f => f.endsWith(".js"));

for (const file of slashFiles) {
    const command = require(`./slash/${file}`);
    commands.push(command.data.toJSON());
}

const rest = new REST({ version: "10" }).setToken(process.env.TOKEN);

(async () => {
    try {
        console.log("Deploying guild commands...");
        await rest.put(
            Routes.applicationGuildCommands(
                process.env.APPLICATION_ID,
                process.env.GUILD_ID
            ),
            { body: commands }
        );
        console.log("Commands deployed.");
    } catch (err) {
        console.error(err);
    }
})();