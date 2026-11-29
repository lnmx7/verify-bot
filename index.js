require('./env'); // يقرأ .env
const { Client, GatewayIntentBits, REST, Routes, SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, PermissionFlagsBits, ChannelType, Options, MessageFlags } = require('discord.js');

/* تقليل استهلاك الذاكرة: ما نخزّن إلا اللي يحتاجه البوت فعلاً */
const LEAN = {
  makeCache: Options.cacheWithLimits({ MessageManager: 0, GuildEmojiManager: 0, GuildStickerManager: 0, StageInstanceManager: 0, GuildScheduledEventManager: 0, GuildInviteManager: 0, GuildBanManager: 0, PresenceManager: 0, ReactionManager: 0, ReactionUserManager: 0, GuildMemberManager: { maxSize: 100, keepOverLimit: m => m.id === m.client.user?.id } }),
  sweepers: { users: { interval: 3600, filter: () => u => u.id !== u.client.user?.id } },
};

const client = new Client({ ...LEAN, intents: [GatewayIntentBits.Guilds] });

const cmds = [
  new SlashCommandBuilder().setName('verify-setup').setDescription('انشر رسالة التحقق بزر في روم').setDMPermission(false)
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
    .addRoleOption(o => o.setName('role').setDescription('الرتبة اللي تنعطى بعد التحقق').setRequired(true))
    .addChannelOption(o => o.setName('channel').setDescription('الروم (الافتراضي: الحالي)').addChannelTypes(ChannelType.GuildText))
    .addRoleOption(o => o.setName('remove').setDescription('رتبة تنشال بعد التحقق (مثل رتبة غير موثّق)'))
    .addStringOption(o => o.setName('title').setDescription('عنوان الرسالة').setMaxLength(100))
    .addStringOption(o => o.setName('text').setDescription('نص الرسالة').setMaxLength(500)),
];

/* لا يحتاج قاعدة بيانات: رقم الرتبة محفوظ داخل الزر نفسه */
client.on('interactionCreate', async i => {
  if (i.isChatInputCommand() && i.commandName === 'verify-setup') {
    const role = i.options.getRole('role'), rem = i.options.getRole('remove'), ch = i.options.getChannel('channel') || i.channel;
    if (role.managed || role.id === i.guild.id) return i.reply({ content: 'اختر رتبة عادية (مو @everyone ولا رتبة بوت)', flags: MessageFlags.Ephemeral });
    if (!role.editable) return i.reply({ content: 'رتبة البوت لازم تكون أعلى من رتبة التحقق في ترتيب الرتب', flags: MessageFlags.Ephemeral });
    const e = new EmbedBuilder().setColor(0x57f287).setTitle(i.options.getString('title') || '✅ التحقق')
      .setDescription(i.options.getString('text') || 'اضغط الزر بالأسفل لتأكيد أنك عضو حقيقي وتفتح لك باقي رومات السيرفر.');
    const btn = new ButtonBuilder().setCustomId(`verify:${role.id}:${rem ? rem.id : 0}`).setLabel('تحقق').setEmoji('✅').setStyle(ButtonStyle.Success);
    await ch.send({ embeds: [e], components: [new ActionRowBuilder().addComponents(btn)] });
    return i.reply({ content: `✅ تم نشر رسالة التحقق في ${ch}`, flags: MessageFlags.Ephemeral });
  }
  if (i.isButton() && i.customId.startsWith('verify:')) {
    const [, rid, remId] = i.customId.split(':'), role = i.guild.roles.cache.get(rid);
    if (!role || !role.editable) return i.reply({ content: 'إعداد التحقق غير صالح، بلّغ الإدارة', flags: MessageFlags.Ephemeral });
    if (i.member.roles.cache.has(rid)) return i.reply({ content: 'أنت موثّق من قبل ✅', flags: MessageFlags.Ephemeral });
    try {
      await i.member.roles.add(role, 'Verification button');
      const rem = remId !== '0' && i.guild.roles.cache.get(remId);
      if (rem && rem.editable) await i.member.roles.remove(rem, 'Verification button');
      i.reply({ content: `✅ تم التحقق وحصلت على رتبة **${role.name}**`, flags: MessageFlags.Ephemeral });
    } catch (e) { i.reply({ content: 'تعذّر إعطاؤك الرتبة، بلّغ الإدارة', flags: MessageFlags.Ephemeral }); }
  }
});

client.once('ready', async () => {
  await new REST().setToken(process.env.DISCORD_TOKEN).put(Routes.applicationCommands(client.user.id), { body: cmds.map(c => c.toJSON()) });
  console.log('Ready:', client.user.tag);
});
client.login(process.env.DISCORD_TOKEN);
