// Banking App in JavaScript 
class BankAccount {
    constructor(accountHolder,accountNumber) {
        this.accountHolder = accountHolder;
        this.accountNumber = accountNumber;
        this.balance = 0;

    }
    deposit(amount) {
        if (amount <= 0) {
            console.log("Deposit amount must be greater than 0");
            return;
        }
        this.balance += amount;
        console.log('Deposited  N {amount }.New balance: N{this.balance}');
    }
    withdraw(amount) {
        if (amount <= 0) {
            console.log('Withdrawal amount must be greater than 0');
            return;
        }
        if (amount > this.balance) {
            console.log('Insufficient funds!')
            return;
        }
        this.balance -= amount;
        console.log('Withdrew N{amount}. New balance :N{this.balance');
    }
    checkBalance() {
        console.log('Account Number :N{{this.accountNumber}');
        console.log('Account Holder: N{this.accountHolder}');
        console.log('Balance: N{this.balance');
    }
}
// Function to generate random 10-digit account numbers 
function generateAccountNumber() {
    return Math.floor(1000000000 + Math.random() * 9000000000);
}
//Example usage 
const myAccount = new
BankAccount('chris oladipupo' ,generateAccountNumber());

myAccount.checkBalance(); //show  initial balance 
myAccount.deposit(1000); //Deposits N1000
myAccount.withdraw(100);  //withdraw N100
myAccount.checkBalance(); //check balance 