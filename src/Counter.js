import React, { Component } from "react";

class Counter extends Component {
  constructor() {
    super();
    this.state = {
      count: 0
    };
  }

  // This method must be INSIDE the class
  increment = () => {
    // Use the functional form of setState for reliability
    this.setState((prevState) => ({
      count: prevState.count + 1
    }));
  };

  decrement = () => {       
    this.setState((prevState) => ({
      count: prevState.count - 1
    }));
  };

  // This method must also be INSIDE the class
  render() {
    return (
      <div>
        <h2>Counter Value: {this.state.count}</h2>
        <button onClick={this.increment}>Increment</button>
        <br></br>
        <button onClick={this.decrement}>Decrement</button>
      </div>
    );
  }
} // <-- The class closing brace goes here

export default Counter;

