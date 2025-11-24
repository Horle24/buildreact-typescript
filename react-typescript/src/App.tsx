import React from 'react';
import Greeting from './components/Greeting';
import Counter from './components/Counter';
import './App.css';

/**
 * Main App component that demonstrates TypeScript components
 * This component showcases both functional and class components
 * with proper TypeScript typing
 */
const App: React.FC = () => {
  return (
    <div className="app">
      {/* App Header Section */}
      <header className="app-header">
        <h1>TypeScript React Components Demo</h1>
        <p>Demonstrating Functional and Class Components with TypeScript</p>
      </header>

      {/* Main Content Section */}
      <main className="main-content">
        
        {/* Greeting Component Section */}
        <section className="component-section">
          <h2>Functional Component Example</h2>
          <div className="components-grid">
            {/* Demonstrating Greeting component with different props */}
            <div className="component-card">
              <h3>Greeting Component</h3>
              <Greeting name="Alice" />
              <Greeting name="Bob" />
              <Greeting name="TypeScript Developer" />
            </div>
          </div>
        </section>

        {/* Counter Component Section */}
        <section className="component-section">
          <h2>Class Component Example</h2>
          <div className="components-grid">
            {/* Multiple Counter instances to demonstrate state isolation */}
            <div className="component-card">
              <h3>Counter 1</h3>
              <Counter />
            </div>
            <div className="component-card">
              <h3>Counter 2</h3>
              <Counter />
            </div>
            <div className="component-card">
              <h3>Counter 3</h3>
              <Counter />
            </div>
          </div>
        </section>

        {/* TypeScript Features Section */}
        <section className="typescript-info">
          <h2>TypeScript Features Demonstrated</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>✅ Interface Definitions</h3>
              <p>Properly typed props and state interfaces</p>
            </div>
            <div className="feature-card">
              <h3>✅ Type Safety</h3>
              <p>Compile-time error checking for props</p>
            </div>
            <div className="feature-card">
              <h3>✅ Component Typing</h3>
              <p>React.FC for functional components</p>
            </div>
            <div className="feature-card">
              <h3>✅ Class Components</h3>
              <p>Properly typed state and methods</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Section */}
      <footer className="app-footer">
        <p>Built with React & TypeScript</p>
      </footer>
    </div>
  );
};

export default App;