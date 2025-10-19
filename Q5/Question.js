"use strict";
class State {
    turnOn(light) { console.log("Action not allowed in current state."); }
    turnOff(light) { console.log("Action not allowed in current state."); }
    detectMotion(light) { console.log("Action not allowed in current state."); }
    adjustBrightness(light, timeOfDay) { console.log("Action not allowed in current state."); }
}
class OffState extends State {
    turnOn(light) {
        console.log("Light turned ON manually.");
        light.setState(new OnState());
    }
    detectMotion(light) {
        console.log("Motion detected. Turning light ON.");
        light.setState(new MotionDetectionState());
    }
}
class OnState extends State {
    turnOff(light) {
        console.log("Light turned OFF manually.");
        light.setState(new OffState());
    }
    adjustBrightness(light, timeOfDay) {
        console.log(`Adjusting brightness for ${timeOfDay}...`);
        light.setState(new BrightnessAdjustmentState());
    }
}
class MotionDetectionState extends State {
    turnOff(light) {
        console.log("Motion light turned OFF.");
        light.setState(new OffState());
    }
    adjustBrightness(light, timeOfDay) {
        console.log(`Adjusting brightness for ${timeOfDay} due to motion.`);
        light.setState(new BrightnessAdjustmentState());
    }
}
class BrightnessAdjustmentState extends State {
    turnOff(light) {
        console.log("Light turned OFF.");
        light.setState(new OffState());
    }
    turnOn(light) {
        console.log("Light remains ON.");
        light.setState(new OnState());
    }
}
class SmartLight {
    constructor() {
        this.state = new OffState();
        console.log("Smart Light initialized: OFF");
    }
    setState(state) { this.state = state; }
    turnOn() { this.state.turnOn(this); }
    turnOff() { this.state.turnOff(this); }
    detectMotion() { this.state.detectMotion(this); }
    adjustBrightness(timeOfDay) { this.state.adjustBrightness(this, timeOfDay); }
}
const light = new SmartLight();
light.turnOn();
light.adjustBrightness("day");
light.turnOff();
light.detectMotion();
light.adjustBrightness("night");
