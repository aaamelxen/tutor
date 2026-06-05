let currentTaskIndex = 0;

const taskNumber = document.getElementById("taskNumber");
const taskLevel = document.getElementById("taskLevel");
const taskTitle = document.getElementById("taskTitle");
const taskDescription = document.getElementById("taskDescription");
const taskRequirements = document.getElementById("taskRequirements");
const codeInput = document.getElementById("codeInput");
const aiResponse = document.getElementById("aiResponse");
const statusBox = document.getElementById("status");

const prevTaskButton = document.getElementById("prevTask");
const nextTaskButton = document.getElementById("nextTask");
const insertTemplateButton = document.getElementById("insertTemplate");
const checkAnswerButton = document.getElementById("checkAnswer");
const clearCodeButton = document.getElementById("clearCode");

function renderTask() {
  const task = TASKS[currentTaskIndex];

  taskNumber.textContent = `Задание ${currentTaskIndex + 1} из ${TASKS.length}`;
  taskLevel.textContent = task.level;
  taskTitle.textContent = task.title;
  taskDescription.textContent = task.description;

  taskRequirements.innerHTML = "";
  task.requirements.forEach((requirement) => {
    const li = document.createElement("li");
    li.textContent = requirement;
    taskRequirements.appendChild(li);
  });

  codeInput.value = task.template;
  setStatus("muted", "Проверка ещё не выполнялась.");
  aiResponse.textContent = "После нажатия кнопки здесь появится комментарий нейросети.";
}

function setStatus(type, text) {
  statusBox.className = `status ${type}`;
  statusBox.textContent = text;
}

prevTaskButton.addEventListener("click", () => {
  currentTaskIndex = (currentTaskIndex - 1 + TASKS.length) % TASKS.length;
  renderTask();
});

nextTaskButton.addEventListener("click", () => {
  currentTaskIndex = (currentTaskIndex + 1) % TASKS.length;
  renderTask();
});

insertTemplateButton.addEventListener("click", () => {
  codeInput.value = TASKS[currentTaskIndex].template;
  codeInput.focus();
});

clearCodeButton.addEventListener("click", () => {
  codeInput.value = "";
  codeInput.focus();
});

checkAnswerButton.addEventListener("click", async () => {
  const userCode = codeInput.value.trim();

  if (!userCode) {
    setStatus("error", "Введите код перед проверкой.");
    aiResponse.textContent = "Поле ответа пустое.";
    return;
  }

  setStatus("loading", "Идёт проверка через OpenRouter...");
  aiResponse.textContent = "Подождите, нейросеть анализирует ответ.";

  try {
    const result = await checkAnswerWithAI(TASKS[currentTaskIndex], userCode);
    setStatus("success", "Проверка завершена.");
    aiResponse.textContent = result;
  } catch (error) {
    setStatus("error", "Не удалось выполнить проверку.");
    aiResponse.textContent = error.message;
  }
});

renderTask();
