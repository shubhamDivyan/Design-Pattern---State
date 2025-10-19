"use strict";
class State {
    change(light) { console.log("Invalid transition."); }
}
class RedState extends State {
    change(light) {
        console.log("Red → Green");
        light.setState(new GreenState());
    }
}
class GreenState extends State {
    change(light) {
        console.log("Green → Yellow");
        light.setState(new YellowState());
    }
}
class YellowState extends State {
    change(light) {
        console.log("Yellow → Red");
        light.setState(new RedState());
    }
}
class TrafficLight {
    constructor() {
        this.state = new RedState();
        console.log("Light is Red");
    }
    setState(state) { this.state = state; }
    change() { this.state.change(this); }
}
const light = new TrafficLight();
light.change();
light.change();
light.change();
light.change();
