// Подборки из prototype/Home.html. Данные о наборе в концепт не включены.
const groups = [
  [["Раннее развитие", "Игры на внимание, счёт и сравнение предметов"],
   ["Подготовка к школе", "Слушать задание до конца и выполнять два действия по порядку"],
   ["Логопед", "Уточнить возраст приёма и обсудить речь ребёнка"]],
  [["Начальная школа", "Решать задачу в два действия и проверять ответ"],
   ["Подготовка к ВПР", "Обсудить подготовку к первой ВПР в 4-м классе"],
   ["Школьные предметы", "Разобраться в трудной теме по одному предмету"],
   ["Скорочтение", "Читать увереннее и пересказывать своими словами"],
   ["Красивый почерк", "Писать разборчиво и держать строку"],
   ["Иностранные языки", "Понимать речь на слух и поддерживать диалог"],
   ["Каникулы", "Выбрать занятия на время школьных каникул"],
   ["Логопед", "Узнать, работает ли логопед с детьми этого возраста"],
   ["Рисование", "Обсудить занятия для начинающих и материалы для рисования"]],
  [["Школьные предметы", "Вернуться к пропущенной теме и подготовиться к контрольной"],
   ["Подготовка к ВПР", "Научиться читать условия и проверять ответы"],
   ["Подготовка к ОГЭ", "В 8-м классе наметить темы для подготовки к ОГЭ"],
   ["Скорочтение", "Понимать длинные условия и выделять главное в параграфе"],
   ["Красивый почерк", "Сохранять разборчивый почерк при быстрой записи"],
   ["Иностранные языки", "Разговориться и закрепить школьную лексику"],
   ["Каникулы", "Обсудить занятия на каникулах для 11-летних"],
   ["Логопед", "Узнать, работает ли логопед с детьми этого возраста"],
   ["Рисование", "Обсудить занятия для начинающих и материалы для рисования"]],
  [["Подготовка к ОГЭ", "Разобрать пробную работу по выбранному предмету"],
   ["Школьные предметы", "Повторить темы, в которых остались пробелы"],
   ["Иностранные языки", "Потренировать устную речь и понимание на слух"],
   ["Образование за рубежом", "Обсудить страну и язык дальнейшего обучения"],
   ["Логопед", "Узнать, работает ли логопед с детьми этого возраста"]],
  [["Подготовка к ЕГЭ", "Спланировать подготовку по выбранным предметам"],
   ["Подготовка к ВПР", "Разобрать задания ВПР, если работа есть в плане класса"],
   ["Школьные предметы", "Разобрать сложные темы старших классов"],
   ["Иностранные языки", "Подготовиться к общению на иностранном языке"],
   ["Учёба в Китае после школы", "Сравнить программы, требования и расходы на первый год"],
   ["Логопед", "Узнать, работает ли логопед с детьми этого возраста"]]
];

const modal = document.querySelector("dialog");
const detail = modal.querySelector(".detail");
const tabs = [...document.querySelectorAll(".tabs button")];
const searchItems = [...new Map(groups.flat().map(item => [item[0],item])).values()];
const agency = name => name.includes("за рубежом") || name.includes("Китае");
const row = '<svg aria-hidden="true"><use href="#arrow"/></svg>';

function selectAge(age) {
  tabs.forEach((tab,i) => tab.setAttribute("aria-pressed", i === age));
  document.querySelector(".subjects").innerHTML = groups[age].map(([name,text]) =>
    '<button data-course="'+name+'"><b>'+name+'</b><span>'+text+'</span>'+row+'</button>'
  ).join("");
}
tabs.forEach((tab,i) => tab.addEventListener("click", () => selectAge(i)));
selectAge(0);

const links = {
  programs: ["Занятия", '<a href="#goals">Выбрать по цели</a><a href="#programs">Выбрать по возрасту</a><button data-panel="catalog">Все 13 программ</button><button data-panel="tutor">Подобрать репетитора</button>'],
  about: ["О центре", '<p>Занятия проходят индивидуально, в паре и в группе. По отдельным предметам можно заниматься онлайн.</p><a href="#contacts">Адреса и контакты</a><a href="#price">Стоимость занятий</a>'],
  abroad: ["Учёба за рубежом", '<p>Начните с языка обучения и бюджета на год. Агентство поможет выбрать страну и подберёт учебные заведения по запросу.</p><p>Консультации платные. Стоимость уточните у специалиста.</p><button data-panel="phone">Как связаться с центром →</button>'],
  tutor: ["Подобрать репетитора", '<p>В заявке укажите своё имя, номер телефона и возраст ученика.</p><p>Специалист позвонит и поможет выбрать преподавателя. Для разговора можно подготовить пример задания, которое даётся трудно.</p><a href="#price">Сколько стоит занятие →</a><a href="#contacts">Контакты центра →</a><small>Это концепт. Сбор и отправка заявок отключены.</small>'],
  phone: ["Связаться с центром", '<p>+7 (918) 970-22-79<br>Принимаем звонки с 09:00 до 20:00</p><p>repetitor-kubani@mail.ru</p><a href="#contacts">Где проходят занятия →</a><small>В концепте заказ обратного звонка отключён.</small>'],
  catalog: ["Все 13 программ", searchItems.filter(([name]) => !agency(name)).map(([name]) => courseLink(name)).join("")],
  search: ["Поиск по занятиям", '<input type="search" aria-label="Название занятия" placeholder="Например, математика или ОГЭ"><div class="detail results"></div>']
};
function courseLink(name) {
  return '<button data-course="'+name+'">'+name+'</button>';
}
function showPanel([title, html]) {
  modal.querySelector("h2").textContent = title;
  detail.innerHTML = html;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  const input = modal.querySelector("input");
  if (input) {
    input.focus();
    input.oninput = () => {
      const term = input.value.toLowerCase().trim();
      const names = searchItems.filter(([name, desc]) =>
        (name+" "+desc+(name==="Школьные предметы" ? " математика" : "")).toLowerCase().includes(term));
      modal.querySelector(".results").innerHTML = names.map(([name]) => courseLink(name)).join("") ||
        '<p>Такого названия нет в подборке.</p><button data-panel="tutor">Подобрать репетитора →</button>';
    };
    input.oninput();
  }
}
document.addEventListener("click", event => {
  const button = event.target.closest("button, a");
  if (!button) return;
  if (button.matches("dialog a, .close")) modal.close();
  const {panel, course} = button.dataset;
  if (panel) showPanel(links[panel]);
  if (course) {
    if (agency(course)) return showPanel(links.abroad);
    const group = groups[tabs.findIndex(b => b.getAttribute("aria-pressed")==="true")];
    const [,description] = [...group,...searchItems].find(([name]) => name === course);
    const explanation = button.closest(".exam") ? "Разберём пробную работу по выбранному предмету и определим, какие темы повторить в первую очередь" : description;
    showPanel([course, '<p>'+explanation+'.</p><p>Администратор уточнит наличие мест, формат и время занятий.</p><a href="#price">Стоимость занятий →</a><a href="#contacts">Контакты центра →</a>']);
  }
});

