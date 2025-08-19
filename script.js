const readline = require("readline");

let balance = 0;

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function showMenu() {
  console.log("\n========== My Bank ==========");
  console.log(`Current Balance: $${balance.toFixed(2)}`);
  console.log("1. Deposit");
  console.log("2. Withdraw");
  console.log("3. Exit");
  rl.question("Choose an option: ", handleMenu);
}

function handleMenu(option) {
  switch (option.trim()) {
    case "1":
      rl.question("Enter amount to deposit: $", (amount) => {
        const deposit = parseFloat(amount);
        if (isValidAmount(deposit)) {
          balance += deposit;
          console.log(`Deposited $${deposit.toFixed(2)} successfully.`);
        } else {
          console.log("Invalid amount. Please enter a positive number.");
        }
        showMenu();
      });
      break;

    case "2":
      rl.question("Enter amount to withdraw: $", (amount) => {
        const withdraw = parseFloat(amount);
        if (!isValidAmount(withdraw)) {
          console.log("Invalid amount. Please enter a positive number.");
        } else if (withdraw > balance) {
          console.log("Insufficient balance.");
        } else {
          balance -= withdraw;
          console.log(`Withdrew $${withdraw.toFixed(2)} successfully.`);
        }
        showMenu();
      });
      break;

    case "3":
      console.log("Thank you for using My Bank!");
      rl.close();
      break;

    default:
      console.log("Invalid option. Please choose 1, 2, or 3.");
      showMenu();
  }
}

function isValidAmount(amount) {
  return !isNaN(amount) && amount > 0;
}

// Start the app
showMenu();
