import { Client, GatewayIntentBits, Events } from 'discord.js';
import dotenv from 'dotenv';

dotenv.config();

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildMembers
    ]
});

client.login(process.env.DISCORD_TOKEN);

client.once(Events.ClientReady, async () => {
    console.log(`導入サーバー数: ${client.guilds.cache.size}サーバー`);
    client.guilds.cache.forEach(guild => {
        console.log(`導入サーバー: ${guild.name}`);
    });
});