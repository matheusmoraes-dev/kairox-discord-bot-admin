const { PermissionsBitField } = require('discord.js');

module.exports = {
  name: 'clear',
  description: 'Apaga mensagens no canal',
  async execute(message, args) {
    if (!message.member.permissions.has(PermissionsBitField.Flags.ManageMessages))
      return message.reply('❌ Você não tem permissão para usar isso.');

    const quantidade = parseInt(args[0]);
    if (isNaN(quantidade) || quantidade < 1 || quantidade > 100)
      return message.reply('❌ Use um número entre 1 e 100.');

    await message.channel.bulkDelete(quantidade, true);
    message.reply(`✅ ${quantidade} mensagens apagadas.`);
  }
};