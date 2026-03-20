const { PermissionsBitField } = require('discord.js');

module.exports = {
  name: 'kick',
  description: 'Expulsa um membro do servidor',
  async execute(message, args) {
    if (!message.member.permissions.has(PermissionsBitField.Flags.KickMembers))
      return message.reply('❌ Você não tem permissão para usar isso.');

    const membro = message.mentions.members.first();
    if (!membro) return message.reply('❌ Mencione alguém para expulsar.');

    const motivo = args.slice(1).join(' ') || 'Sem motivo';
    await membro.kick(motivo);
    message.reply(`✅ ${membro.user.tag} foi expulso. Motivo: ${motivo}`);
  }
};