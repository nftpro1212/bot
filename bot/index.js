import { Telegraf } from "telegraf";
import dotenv from "dotenv";

dotenv.config(); // .env fayldan ma'lumotlarni yuklaydi

// 🔹 Token va URL env fayldan olinadi
const BOT_TOKEN = process.env.BOT_TOKEN;
const WEBAPP_URL = process.env.WEBAPP_URL;

// 🔹 Token mavjudligini tekshiramiz
if (!BOT_TOKEN) {
  throw new Error("❌ BOT_TOKEN .env faylida topilmadi!");
}

// 🔹 Botni ishga tushiramiz
const bot = new Telegraf(BOT_TOKEN);

// /start buyrug‘i uchun javob
bot.start((ctx) => {
  ctx.reply("👋 Salom! Quyidagi tugma orqali WebApp'ni oching:", {
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: "🚀 WebApp'ni ochish",
            web_app: { url: WEBAPP_URL },
          },
        ],
      ],
    },
  });
});

// 🔹 Botni ishga tushirish
bot.launch();

// Render yoki Railway uchun signalni to‘xtatish
process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));

console.log("🤖 Telegram WebApp boti ishga tushdi!");