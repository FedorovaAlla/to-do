let defaultItems = [
	"Сделать проектную работу",
	"Полить цветы",
	"Пройти туториал по Реакту",
	"Сделать фронт для своего проекта",
	"Прогуляться по улице в солнечный день",
	"Помыть посуду",
];

const todoContainer = document.querySelector(".to-do__list");
const todoForm = document.querySelector(".to-do__form");
const todoInput = document.querySelector(".to-do__input");

function fetchSavedTasks() {
	// Ищем сохранённый список в памяти браузера
	const storedTasks = localStorage.getItem("tasks");
	if (storedTasks) {
		return JSON.parse(storedTasks);
	}
	// Если в хранилище пусто, берём стартовый список
	return defaultItems;
}

function buildTodoItem(taskText) {
	const itemTemplate = document.getElementById("to-do__item-template");
	const itemNode = itemTemplate.content.querySelector(".to-do__item").cloneNode(true);
	const titleNode = itemNode.querySelector(".to-do__item-text");
	const removeButton = itemNode.querySelector(".to-do__item-button_type_delete");
	const copyButton = itemNode.querySelector(".to-do__item-button_type_duplicate");
	const changeButton = itemNode.querySelector(".to-do__item-button_type_edit");
	
	// Записываем текст задачи в карточку
	titleNode.textContent = taskText;
	
	// Слушатель для удаления карточки
	removeButton.addEventListener("click", () => {
		itemNode.remove();
		const currentTasks = extractTasksFromPage();
		writeTasksToStorage(currentTasks);
	});
	
	// Слушатель для дублирования карточки
	copyButton.addEventListener("click", () => {
		const currentTitle = titleNode.textContent;
		const duplicatedNode = buildTodoItem(currentTitle);
		todoContainer.prepend(duplicatedNode);
		const currentTasks = extractTasksFromPage();
		writeTasksToStorage(currentTasks);
	});
	
	// Включение режима правки текста при нажатии на кнопку редактирования
	changeButton.addEventListener("click", () => {
		titleNode.contentEditable = "true";
		titleNode.focus();
	});
	
	titleNode.addEventListener("blur", () => {
		titleNode.contentEditable = "false";
		const currentTasks = extractTasksFromPage();
		writeTasksToStorage(currentTasks);
	});
	
	return itemNode;
}

function extractTasksFromPage() {
	// Собираем все DOM-узлы с текстом задач
	const titleNodes = document.querySelectorAll(".to-do__item-text");
	const taskList = [];
	
	// Перебираем найденные узлы и сохраняем их содержимое в массив
	titleNodes.forEach(node => {
		taskList.push(node.textContent);
	});
	
	return taskList;
}

function writeTasksToStorage(taskList) {
	// Записываем актуальный массив в localStorage
	localStorage.setItem("tasks", JSON.stringify(taskList));
}

// Загружаем задачи при открытии страницы
defaultItems = fetchSavedTasks();

// Отрисовываем список на экране
defaultItems.forEach(taskText => {
	todoContainer.append(buildTodoItem(taskText));
});

// Слушатель отправки формы
todoForm.addEventListener("submit", (evt) => {
	// Предотвращаем обновление страницы
	evt.preventDefault();
	
	// Считываем введённый пользователем текст
	const enteredText = todoInput.value;
	
	// Игнорируем пустую строку
	if (enteredText.trim() === "") {
		return;
	}
	
	// Создаём карточку и добавляем её в верхнюю часть списка
	const createdItem = buildTodoItem(enteredText);
	todoContainer.prepend(createdItem);
	
	// Синхронизируем данные и записываем в хранилище
	defaultItems = extractTasksFromPage();
	writeTasksToStorage(defaultItems);
	
	// Очищаем поле ввода
	todoInput.value = "";
});
