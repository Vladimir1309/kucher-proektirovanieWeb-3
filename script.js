// Задача 1. Переключатель темы

let toggleThemeButton = document.querySelector(".toggleTheme");

// function toggleThemeFunc(theme){
//     if(document.body.classList.length) {
//         document.body.classList.remove(document.body.classList);
//     }
//     if (theme) document.body.classList.add(theme);
// }

// toggleThemeButton.onclick = () => toggleThemeFunc('darkTheme');

toggleThemeButton.onclick = () =>
  document.body.classList.toggle("toggleTheme--active");

// Задача 2. Счётчик символов в поле ввода

let symbolCount = document.querySelector(".symbolCount");
let symbolText = document.querySelector(".symbolText");

// function symbolFunc() {
//   symbolText.textContent = `Введено: ${symbolCount.value.length} / 100`;

//   if (symbolCount.value.length > 100) symbolText.style.color = "#ff0000";
//   else symbolText.style.color = "";
// }

function symbolFunc() {
  symbolText.textContent = `Введено: ${symbolCount.value.length} / 100`;
  symbolText.classList.toggle(
    "symbolText--active",
    symbolCount.value.length > 100
  );
}

symbolCount.oninput = () => symbolFunc();

// symbolCount.oninput = () => symbolText.textContent = `Введено: ${symbolCount.value.length} / 100`;

// if (symbolCount.value.length > 100)
//     symbolText.style.color = "#ff0000";

// Задача 3. Список дел.

let workInput = document.querySelector(".workInput");
let task03 = document.querySelector(".task03");
let workAdd = document.querySelector(".workAdd");
let ul = task03.querySelector("ul");

const error = document.createElement("p");
error.textContent = "Пустую строку добавлять нельзя!";
error.style.color = "#ff0000";

function workFuncAdd() {
  let workInputText = workInput.value.trim();
  if (ul === null && workInputText !== "") {
    ul = document.createElement("ul");
    task03.append(ul);
  }

  if (workInputText !== "") {
    const li = document.createElement("li");
    const button = document.createElement("button");
    li.textContent = workInputText;
    button.textContent = "Удалить";
    button.onclick = () => {
      li.remove();
      if (ul.children.length === 0) {
        ul.remove();
        ul = null;
      }
    };
    ul.append(li);
    li.append(button);
    workInput.value = "";
    error.remove();
  } else if (!task03.contains(error)) task03.append(error);
}
workAdd.onclick = () => workFuncAdd();

// Задача 4. Фильтр карточек по поиску

let cardContainerInner = document.querySelector(".cardContainerInner");
let cardContainerInnerP = cardContainerInner.querySelectorAll("p");
let cardFilterInput = document.querySelector(".cardFilter");

function filterCard() {
  const searchText = cardFilterInput.value.trim().toLowerCase();
  cardContainerInnerP.forEach((card) => {
    const cardText = card.textContent.toLowerCase();
    const isMatch = cardText.includes(searchText);
    card.style.display = isMatch ? "" : "none";
  });
}

cardFilterInput.oninput = () => filterCard();

// Задача 5. Галерея с увеличением

let barfGalleryImg = document.barfGallery.querySelectorAll("img");
let task05 = document.querySelector(".task05");

barfGallery.onclick = () => {
    barfGalleryImg.forEach((img) => {
        // img.style
        task05.append(img);
    });
}