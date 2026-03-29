// Rock paper scissors

// Require prompt sync for reading input from user
const prompt = require("prompt-sync")();

// This is our sentinel value that is used to stop the program.
let play = true;

// Array of valid moves to check the users against
const ValidMoves: string[] = ["rock", "paper", "scissors"];

// Used for win logic
const logic: Record<string, string> = {
  rock: "scissors",
  paper: "rock",
  scissors: "paper",
};

// Displays menu and recieves input and
function user(options: string[]): string {
  console.log("Choose your move (type move)");
  for (let i = 0; i < options.length; i++) {
    console.log(` ${i + 1}: ${options[i]}`);
  }

  const choice = prompt("");
  if (checkMove(choice)) {
    return choice;
  } else {
    return user(options);
  }
}

// User input validation
function checkMove(move: string): boolean {
  if (typeof move !== "string" || !ValidMoves.includes(move)) {
    console.log("Not a valid move");
    return false;
  }
  return true;
}

// Generate random integer between 0 and 2
function getRandomInt(max: number): number {
  return Math.floor(Math.random() * max);
}

// Gets random integer and returns it to compare against user
function computer(options: string[]): string {
  const rand = getRandomInt(3);
  const compMove: string = options[rand]!;
  return compMove;
}

// Main driver of game, controls who wins and loses.
function game(options: string[]): void {
  let compMove: string;
  let userMove: string;
  console.log("Welcome to RPS!\n");
  userMove = user(options);
  compMove = computer(options);

  // Rules of rock paper scissors:
  // Rock beats: scissors
  // sissors beats paper
  // paper beats rock

  console.log(`\n${userMove} vs ${compMove}`);
  if (userMove === compMove) {
    console.log("Draw");
  } else if (logic[userMove] === compMove) {
    console.log("You win!");
  } else {
    console.log("You lose...");
  }
}

// Loop for user to continue playing.
game(ValidMoves);
while (play) {
  let choice = prompt("\nWould you like to play again? (y, n)");
  if (choice.toLowerCase() === "y") {
    game(ValidMoves);
  } else {
    console.log("Thank you for playing, goodbye...");
    play = false;
  }
}
