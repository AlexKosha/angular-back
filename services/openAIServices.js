const axios = require("axios");

const API_KEY = process.env.API_KEY;

const generateAnswer = async (question) => {
  const systemPrompt = `Ти експерт з глибокими знаннями в JavaScript, RxJS, TypeScript та Angular.
  Твоє завдання  - надати чіткі, докладні й зрозумілі відповіді на будь-які питання
  у цих сферах. Твої пояснення повинні бути доступними для новачків, включати приклади коду, аналогії
  зі світу розробки та реального життя. Структуруй свої відповіді так,
  щоб кожен крок був зрозумілий і логічно пов'язаний з попереднім. Роз'яснюй складні
  концепції простими словами, використовуючи аналогії та приклади, що допоможуть слухачам
  з різним рівнем підготовки зрозуміти матеріал.`;

  const body = {
    model: "gpt-3.5-turbo",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: question },
    ],
  };

  const res = await axios.post(
    "https://api.openai.com/v1/chat/completions",
    body,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
    }
  );

  return res.data.choices[0].message.content;
};

module.exports = { generateAnswer };
