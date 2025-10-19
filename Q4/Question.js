"use strict";
class State {
    insertCard(atm) { console.log("Action not allowed in current state."); }
    enterPin(atm) { console.log("Action not allowed in current state."); }
    withdrawCash(atm) { console.log("Action not allowed in current state."); }
    dispenseCash(atm) { console.log("Action not allowed in current state."); }
}
class IdleState extends State {
    insertCard(atm) {
        console.log("Card inserted. Please enter your PIN.");
        atm.setState(new CardInsertedState());
    }
}
class CardInsertedState extends State {
    enterPin(atm) {
        console.log("PIN verified. You can now withdraw cash.");
        atm.setState(new AuthenticatedState());
    }
}
class AuthenticatedState extends State {
    withdrawCash(atm) {
        console.log("Processing withdrawal...");
        atm.setState(new DispensingCashState());
    }
}
class DispensingCashState extends State {
    dispenseCash(atm) {
        console.log("Dispensing cash... Returning to Idle state.");
        atm.setState(new IdleState());
    }
}
class ATM {
    constructor() {
        this.state = new IdleState();
        console.log("ATM ready. Waiting for user.");
    }
    setState(state) { this.state = state; }
    insertCard() { this.state.insertCard(this); }
    enterPin() { this.state.enterPin(this); }
    withdrawCash() { this.state.withdrawCash(this); }
    dispenseCash() { this.state.dispenseCash(this); }
}
const atm = new ATM();
atm.insertCard();
atm.enterPin();
atm.withdrawCash();
atm.dispenseCash();
