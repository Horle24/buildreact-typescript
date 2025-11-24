import React from 'react';

/**
 * Interface defining the props for Greeting component
 * @interface GreetingProps
 * @property {string} name - The name to display in the greeting
 * This interface ensures type safety for component props
 */
interface GreetingProps {
  name: string;
}

/**
 * Functional React component that displays a greeting message
 * 
 * @component
 * @example
 * // Usage example:
 * <Greeting name="John" />
 * 
 * @param {GreetingProps} props - The props for the component
 * @returns {JSX.Element} A div element containing the greeting message
 * 
 * Features demonstrated:
 * - React.FC with TypeScript interface
 * - Prop destructuring with type safety
 * - Functional component best practices
 */
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return (
    <div className="greeting">
      {/* Greeting message with dynamic name */}
      Hello, <span className="name-highlight">{name}</span>!
    </div>
  );
};

export default Greeting;