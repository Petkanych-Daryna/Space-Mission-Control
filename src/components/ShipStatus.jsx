import React, { Component } from "react";

export class ShipStatus extends Component {
  state = {
    ready: false,
  };


  componentDidMount(){
    this.timer = setTimeout(()=>{
      this.setState({ready: true});
      this.props.addLog("Ship is ready")
    }, 2000)
  }

  componentWillUnmount(){
    clearTimeout(this.timer)
  }


  render() {
    return (
      <div>
        {this.state.ready ? (
          <p>Ship is ready</p>
        ) : (
          <p>Initializing systems...</p>
        )}
      </div>
    );
  }
}
