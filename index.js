// let cellss = document.getElementById("cells");
// let count = 0;
// function addXando() {
//   let cell = cellss.textContent;
//   if (count % 2 == 0) {
//     cell.textContent = "o";
//     cell.textContent.add(yellow);
//   } else {
//     cell.textContent = "x";
//     cell.textContent.add(blue);
//   }
//   count++;
// }
let cells = document.getElementsByClassName("cell");

let count = 0;

function addXando(index) {
  let cell = cells[index];

  if (count % 2 === 0) {
    cell.textContent = "O";

    cell.classList.remove("blue");

    cell.classList.add("yellow");
  } else {
    cell.textContent = "X";

    cell.classList.remove("yellow");

    cell.classList.add("blue");
  }
  let status = document.getElementsByClassName("status")[0];
  if (
    cells[0].textContent === cells[3].textContent &&
    cells[3].textContent === cells[6].textContent &&
    cells[1].textContent === cells[4].textContent &&
    cells[4].textContent === cells[7].textContent &&  
    "x"
  ) {
    status.textContent = "X won";
  } else {
    status.textContent = "O won";
  }
  //  if (cells[0].textContent === "x") {
  //   // cells[0].style.color = green;
  //   let status = document.getElementsByClassName("status")[0];
  //   status.textContent = "x won";
  // } else {
  //   alert = "0 won";
  // }
  count++;
}
