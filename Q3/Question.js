"use strict";
class State {
    play(player) { console.log("Action not allowed in current state."); }
    pause(player) { console.log("Action not allowed in current state."); }
    stop(player) { console.log("Action not allowed in current state."); }
}
class PlayState extends State {
    pause(player) {
        console.log("Pausing media...");
        player.setState(new PauseState());
    }
    stop(player) {
        console.log("Stopping media...");
        player.setState(new StopState());
    }
}
class PauseState extends State {
    play(player) {
        console.log("Resuming media...");
        player.setState(new PlayState());
    }
    stop(player) {
        console.log("Stopping media from paused state...");
        player.setState(new StopState());
    }
}
class StopState extends State {
    play(player) {
        console.log("Playing media from start...");
        player.setState(new PlayState());
    }
}
class MediaPlayer {
    constructor() {
        this.state = new StopState();
        console.log("Media Player initialized in Stop state.");
    }
    setState(state) { this.state = state; }
    play() { this.state.play(this); }
    pause() { this.state.pause(this); }
    stop() { this.state.stop(this); }
}
const player = new MediaPlayer();
player.play();
player.pause();
player.play();
player.stop();
