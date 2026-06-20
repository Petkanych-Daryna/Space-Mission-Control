import React, { Component } from "react";
import { ShipStatus } from "./ShipStatus";
import { FuelSystem } from "./FuelSystem";
import { EventLog } from "./EventLog";

export class MissionControl extends Component {
  state = {
    started: false,
    logs: [],
    key: 0,
  };

  addLog = (text) => {
    const time = new Date().toLocaleTimeString();
    this.setState((prev) => ({
      logs: [...prev.logs, `[${time}] ${text}`],
    }));
  };

  startMission = () => {
    this.setState({ started: true, logs: [] });
    this.addLog("Mission started");
  };

  abortMission = () => {
    this.setState({ started: false });
    this.addLog("Mission abort");
  };

  missionFailed = () => {
    this.setState({ started: false });
    this.addLog("Mission failed");
  };

  restartMission = () => {
    this.setState((prev) => ({
      started: true,
      logs: [],
      key: prev.key + 1
    }));
    this.addLog("Missing restarted")
  }

  render() {
    return (
      <div>
        <h1>🚀 Space Mission Control</h1>
        {!this.state.started && <p>Mission not started</p>}
        {!this.state.started && (
          <button onClick={this.startMission}>Start Mission</button>
        )}

        {this.state.started && (
          <>
            <button onClick={this.abortMission} type="button">
              Abort Mission
            </button>
            <button onClick={this.restartMission} type="button">
              Restart Missing
            </button>

            <ShipStatus key={this.state.key} addLog={this.addLog} />

            <FuelSystem key={this.state.key} addLog={this.addLog} onFail={this.missionFailed} />
          </>
        )}

        <EventLog logs={this.state.logs}/>
      </div>
    );
  }
}
