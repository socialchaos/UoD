let secretNumber = 7;
let userGuess;
do {
    userGuess = Number(prompt("Guess the secret number"));
    if (userGuess!==secretNumber)
    {
        console.log(`Wrong entry: ${userGuess}`);
    }
} while (userGuess!==secretNumber);
        console.log("Bravo! You guessed the secret number!");
        