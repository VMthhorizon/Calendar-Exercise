const now = new Date();

const monthsInItalian = [
  "Gennaio",
  "Febbraio",
  "Marzo",
  "Aprile",
  "Maggio",
  "Giugno",
  "Luglio",
  "Agosto",
  "Settembre",
  "Ottobre",
  "Novembre",
  "Dicembre",
];

const calculateCurrentMonthForH1 = function () {
  const monthsIndex = now.getMonth();
  const currentMonth = monthsInItalian[monthsIndex];
  const h1 = document.querySelector("h1");
  h1.innerText = currentMonth;
};
calculateCurrentMonthForH1();

const numberOfDaysInCurrentMonth = function () {
  const currentMonthIndex = now.getMonth();
  const currentYear = now.getFullYear();
  const lastDayOfTheMonth = new Date(currentYear, currentMonthIndex + 1, 0);
  const numberOfDays = lastDayOfTheMonth.getDate();
  return numberOfDays;
};

const numberOfCells = numberOfDaysInCurrentMonth();

const createCalendarCells = function () {
  const sectionForCells = document.getElementById("section-cell");
  for (let i = 0; i < numberOfCells; i++) {
    const dayCell = document.createElement("div");
    dayCell.classList.add("day");
    const dayCellValue = document.createElement("h3");
    dayCellValue.innerText = i + 1;
    dayCell.appendChild(dayCellValue);
    if (i + 1 === now.getDate()) {
      dayCellValue.classList.add("color-epic");
    }
    sectionForCells.appendChild(dayCell);
  }
};
createCalendarCells();
