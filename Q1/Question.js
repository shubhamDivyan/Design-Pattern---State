"use strict";
class State {
    insertCoin(machine) {
        console.log("Action not allowed in current state.");
    }
    makeSelection(machine) {
        console.log("Action not allowed in current state.");
    }
    dispense(machine) {
        console.log("Action not allowed in current state.");
    }
}
class IdleState extends State {
    insertCoin(machine) {
        console.log("Coin inserted. Moving to Processing state...");
        machine.setState(new ProcessingState());
    }
}
class ProcessingState extends State {
    makeSelection(machine) {
        console.log("Selection made. Moving to Dispensing state...");
        machine.setState(new DispensingState());
    }
}
class DispensingState extends State {
    dispense(machine) {
        console.log("Dispensing item... Returning to Idle state.");
        machine.setState(new IdleState());
    }
}
class VendingMachine {
    constructor() {
        this.state = new IdleState();
        console.log("Machine is in Idle state.");
    }
    setState(newState) {
        this.state = newState;
    }
    insertCoin() {
        this.state.insertCoin(this);
    }
    makeSelection() {
        this.state.makeSelection(this);
    }
    dispense() {
        this.state.dispense(this);
    }
}
const machine = new VendingMachine();
machine.insertCoin();
machine.makeSelection();
machine.dispense();
