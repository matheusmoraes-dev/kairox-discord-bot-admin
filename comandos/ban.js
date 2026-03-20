const { PermissionsBitField } = require('discord.js');

module.exports = {
  name: 'ban',
  description: 'Bane um membro do servidor',
  async execute(message, args) {
    if (!message.member.permissions.has(PermissionsBitField.Flags.BanMembers))
      return message.reply('❌ Você não tem permissão para usar isso.');

    const membro = message.mentions.members.first();
    if (!membro) return message.reply('❌ Mencione alguém para banir.');

    const motivo = args.slice(1).join(' ') || 'Sem motivo';
    await membro.ban({ reason: motivo });
    message.reply(`✅ ${membro.user.tag} foi banido. Motivo: ${motivo}`);
  }
};