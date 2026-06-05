async function checkAnswerWithAI(task, userCode) {
  if (!OPENROUTER_API_KEY || OPENROUTER_API_KEY === "ВСТАВЬТЕ_СЮДА_API_КЛЮЧ") {
    return [
      "API-ключ OpenRouter пока не вставлен.",
      "",
      "Чтобы включить проверку через нейросеть:",
      "1. Откройте файл config.js.",
      "2. Замените строку ВСТАВЬТЕ_СЮДА_API_КЛЮЧ на свой ключ OpenRouter.",
      "3. Сохраните файл и перезапустите страницу.",
      "",
      "Структура проекта уже соответствует заданию: нейросетевая логика вынесена в ai.js, ключ вынесен в config.js."
    ].join("\n");
  }

  const prompt = `
Ты проверяешь учебное задание по программированию.

Задание:
${task.title}

Описание:
${task.description}

Требования:
${task.requirements.map((item, index) => `${index + 1}. ${item}`).join("\n")}

Код пользователя:
${userCode}

Проверь ответ. Ответь на русском языке:
1. Выполнено ли задание.
2. Какие ошибки есть.
3. Как исправить.
4. Дай короткий улучшенный вариант решения, если это нужно.
Не будь слишком строгим к мелким стилевым ошибкам.
`;

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
      "HTTP-Referer": window.location.href,
      "X-Title": "Programming Tutor"
    },
    body: JSON.stringify({
      model: OPENROUTER_MODEL,
      messages: [
        {
          role: "system",
          content: "Ты доброжелательный преподаватель программирования. Проверяй код понятно и кратко."
        },
        {
          role: "user",
          content: prompt
        }
      ]
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Ошибка OpenRouter: ${response.status}\n${errorText}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content || "Нейросеть не вернула текст ответа.";
}
