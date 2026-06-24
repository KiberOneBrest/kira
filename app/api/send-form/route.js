import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(req) {
  try {
    const body = await req.json();
    const { mystery, animal, music } = body;

    // Проверяем наличие API ключа
    if (!process.env.RESEND_API_KEY) {
      console.error("RESEND_API_KEY не установлен");
      return NextResponse.json(
        { message: "Ошибка конфигурации сервера" },
        { status: 500 }
      );
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    const { data, error } = await resend.emails.send({
      from: process.env.EMAIL_FROM || "onboarding@resend.dev",
      to: process.env.EMAIL_TO || "delivered@resend.dev",
      subject: "Новая анкета",
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .field { margin-bottom: 15px; }
              .label { font-weight: bold; color: #333; }
              .value { color: #555; }
            </style>
          </head>
          <body>
            <div class="container">
              <h2 style="color: #2563eb;">📋 Новая анкета</h2>
              <hr style="border: 1px solid #e5e7eb;">
              
              <div class="field">
                <div class="label">🔮 Любимая мистика:</div>
                <div class="value">${mystery || "Не указано"}</div>
              </div>
              
              <div class="field">
                <div class="label">🐾 Любимое животное:</div>
                <div class="value">${animal || "Не указано"}</div>
              </div>
              
              <div class="field">
                <div class="label">🎵 Любимая музыкальная группа:</div>
                <div class="value">${music || "Не указано"}</div>
              </div>
              
              <hr style="border: 1px solid #e5e7eb; margin-top: 20px;">
              <p style="color: #9ca3af; font-size: 14px;">
                Отправлено через форму обратной связи
              </p>
            </div>
          </body>
        </html>
      `,
      text: `
Любимая мистика: ${mystery || "Не указано"}
Любимое животное: ${animal || "Не указано"}
Любимая музыкальная группа: ${music || "Не указано"}
      `,
    });

    if (error) {
      console.error("Ошибка Resend:", error);
      return NextResponse.json(
        { message: "Ошибка отправки письма" },
        { status: 500 }
      );
    }

    console.log("Письмо успешно отправлено:", data);
    return NextResponse.json({ message: "✅ Успешно отправлено!" });
  } catch (error) {
    console.error("Ошибка сервера:", error);
    return NextResponse.json(
      { message: "Внутренняя ошибка сервера" },
      { status: 500 }
    );
  }
}