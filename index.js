// Write code below 💖

const player = Math.floor(Math.random()*3);
const computer = Math.floor(Math.random()*3);

if (computer === 0) {
  console.log("Computer picked: Rock");
} else if (computer === 1){
  console.log("Computer picked: Paper");
} else if (computer === 2) {
  console.log("Computer picked: Scissors");
}


if (player === 0) {
  console.log("Player picked: Rock");
} else if (player === 1) {
  console.log("Player picked: Paper");
} else if (player === 2) {
  console.log("Player picked: Scissors");
}


if (computer === 0 && player === 0) {
  console.log("Win Win");
} else if (computer === 1 && player === 1) {
  console.log("Win Win");
} else if (computer === 2 && player === 2) {
  console.log("Win Win");
} else if (computer === 0 && player === 1) {
  console.log("The Player Win!");
} else if (computer === 0 && player === 2) {
  console.log("The Computer Win!");
} else if (computer === 1 && player === 0) {
  console.log("The Computer Win!");
} else if (computer === 1 && player === 2) {
  console.log("The Player Win!");
} else if (computer === 2 && player === 0) {
  console.log("The Player Win!");
} else if (computer === 2 && player === 1) {
  console.log("The Computer Win!");
}

