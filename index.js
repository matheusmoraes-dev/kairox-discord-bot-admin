const { Client, GatewayIntentBits, Collection, Partials } = require('discord.js');
require('dotenv').config();
const fs = require('fs');
const path = require('path');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
  partials: [Partials.Message, Partials.Channel, Partials.Reaction]
});

// Coleção de comandos
client.commands = new Collection();

// Carrega os comandos da pasta
const comandosPath = path.join(__dirname, 'comandos');
const comandoFiles = fs.readdirSync(comandosPath).filter(file => file.endsWith('.js'));

for (const file of comandoFiles) {
  const comando = require(path.join(comandosPath, file));
  client.commands.set(comando.name, comando);
}

client.once('ready', () => {
  console.log(`✅ Logado como ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
  if (!message.content.startsWith('!') || message.author.bot) return;

  const args = message.content.slice(1).trim().split(/ +/);
  const commandName = args.shift().toLowerCase();

  const command = client.commands.get(commandName);
  if (!command) return;

  try {
    await command.execute(message, args);
  } catch (error) {
    console.error(error);
    message.reply('❌ Ocorreu um erro ao executar este comando.');
  }
});

client.login(process.env.TOKEN);