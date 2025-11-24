import React, { Component } from 'react';

/**
 * Interface defining the props for Counter component
 * @interface CounterProps
 * Currently empty as no props are needed, but can be extended
 * Example: initialCount?: number;
 */
interface CounterProps {
  // Optional props can be added here in the future
  // initialCount?: number;
}

/**
 * Interface defining the state for Counter component
 * @interface CounterState
 * @property {number} count - The current count value
 * This ensures type safety for component state
 */
interface CounterState {
  count: number;
}

/**
 * Class-based React component that implements a counter
 * 
 * @class Counter
 * @extends {Component<CounterProps, CounterState>}
 * 
 * Features demonstrated:
 * - Class component with TypeScript interfaces
 * - Typed state management
 * - Typed class methods
 * - Event handling with proper typing
 */
class Counter extends Component<CounterProps, CounterState> {
  
  /**
   * Component state initialization
   * Using class property syntax with type annotation
   */
  state: CounterState = {
    count: 0
  };

  /**
   * Increment method that updates the counter state
   * 
   * @method increment
   * @returns {void}
   * 
   * Features:
   * - Arrow function for automatic 'this' binding
   * - Explicit void return type
   * - Type-safe setState call
   */
  increment = (): void => {
    this.setState((prevState) => ({
      count: prevState.count + 1
    }));
  };

  /**
   * Decrement method that updates the counter state
   * 
   * @method decrement
   * @returns {void}
   */
  decrement = (): void => {
    this.setState((prevState) => ({
      count: prevState.count - 1
    }));
  };

  /**
   * Reset method that sets counter back to zero
   * 
   * @method reset
   * @returns {void}
   */
  reset = (): void => {
    this.setState({
      count: 0
    });
  };

  /**
   * Render method that returns the component JSX
   * 
   * @returns {JSX.Element} The counter UI with buttons
   */
  render() {
    return (
      <div className="counter">
        {/* Counter display with current count */}
        <div className="counter-display">
          <span className="count-value">{this.state.count}</span>
        </div>
        
        {/* Counter controls */}
        <div className="counter-controls">
          <button 
            onClick={this.decrement} 
            className="btn btn-decrement"
            aria-label="Decrease count"
          >
            -
          </button>
          
          <button 
            onClick={this.reset} 
            className="btn btn-reset"
            aria-label="Reset count to zero"
          >
            Reset
          </button>
          
          <button 
            onClick={this.increment} 
            className="btn btn-increment"
            aria-label="Increase count"
          >
            +
          </button>
        </div>

        {/* Counter status */}
        <div className="counter-status">
          <p className={`status ${this.state.count === 0 ? 'zero' : this.state.count > 0 ? 'positive' : 'negative'}`}>
            Count is {this.state.count === 0 ? 'zero' : this.state.count > 0 ? 'positive' : 'negative'}
          </p>
        </div>
      </div>
    );
  }
}

export default Counter;