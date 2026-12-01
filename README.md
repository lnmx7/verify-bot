# Button Verification Bot

> A simple, safe verification bot: an admin runs /verify-setup with the role to grant (and optionally one to remove, like "Unverified"), the bot posts a message with a button, and members click it to get the role and unlock the server. No database and no special intents, since the role ID lives inside the button itself.

[🌐 Live page / صفحة المشروع](https://ahmadds.qzz.io/w/verify-bot) · [⬇️ Download / تحميل](https://ahmadds.qzz.io/files/verify_bot.zip)

**Version:** 1.0.0  
**Language:** JavaScript  
`Discord` `Bot` `JavaScript` `Node.js` `discord.js` `Slash Commands` `Dark Studio` `Verification` `Captcha` `Roles` `Moderation` `Security`

## 🚀 Setup
1. Download the project and extract it, then install Node.js (18 or newer) on your PC, or make sure it's on your hosting
2. Create a bot in the Discord Developer Portal and copy its token (no special intents needed)
3. Invite it to your server with the `bot` and `applications.commands` scopes
4. Set the token in `DISCORD_TOKEN`
5. Open a terminal in the project folder, then install the packages with the {{Install packages command}}
6. Start it with the {{Run command}}
7. Command: `/verify-setup` (admins only). The bot's role must be above the verification role

```bash
# Install packages command
npm install
# Run command
node index.js
```

## 🚀 طريقة التشغيل
1. نزّل المشروع وفك الضغط عنه، وثبّت Node.js (الإصدار 18 أو أحدث) على جهازك أو تأكد إنه مثبت على الاستضافة
2. أنشئ بوتًا من Discord Developer Portal وانسخ التوكن (ما يحتاج Intents خاصة)
3. ادعُ البوت للسيرفر بصلاحيتي `bot` و`applications.commands`
4. أضف التوكن إلى `DISCORD_TOKEN`
5. افتح الـ cmd داخل مجلد المشروع، ثم نزّل الحزم عن طريق {{أمر تثبيت الحزم}}
6. شغّل المشروع عن طريق {{أمر التشغيل}}
7. الأمر: `/verify-setup` (للمدراء). لازم تكون رتبة البوت أعلى من رتبة التحقق

## 📝 بالعربي

**بوت تحقق بزر**

بوت تحقق بسيط وآمن: المدير يكتب /verify-setup ويحدد الرتبة (وممكن رتبة تنشال مثل «غير موثّق») والبوت ينشر رسالة فيها زر، والعضو يضغطه ياخذ الرتبة ويفتح له السيرفر. ما يحتاج قاعدة بيانات ولا Intents خاصة، لأن رقم الرتبة محفوظ داخل الزر نفسه.

---
Made with ❤️ — more projects at https://ahmadds.qzz.io

📦 [All versions / كل الإصدارات](https://github.com/lnmx7/verify-bot/releases)
