import React, { Component } from "react";

export class FuelSystem extends Component {
  state = {
    fuel: 100,
  };

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState(
        (prev) => ({ fuel: prev.fuel - 5 }),
        () => {
          if (this.state.fuel === 20) {
            this.props.addLog("WARNING: Low fuel!");
          }
          if (this.state.fuel <= 0) {
            this.props.onFail();
          }
        },
      );
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  render() {
    return (
      <div>
        <p>Fuel level: {this.state.fuel}%</p>
        {this.state.fuel <= 20 && <p>WARNING: Low fuel!</p>}
      </div>
    );
  }
}
