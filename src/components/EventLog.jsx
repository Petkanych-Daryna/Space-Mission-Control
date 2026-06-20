import React, { Component } from "react";

export class EventLog extends Component {
  render() {
    return (
      <div>
        <h3>Event Log</h3>
        <ul>
          {this.props.logs.map((log, index) =>(
            <li key={index} >{log}</li>
          ))}
        </ul>
      </div>
    );
  }
}
