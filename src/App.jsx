import './App.css';
import logo from './images/logo.jpg';
import Button from './components/Button';
import Counter from './components/Counter';
import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);
  const handleClick = () => {
    setCount(count+1);
  }
  const handleReset = () => {
    setCount(0);
  }
  return (
    <div className="App">
      <div className='freecodecamp-logo-container'>
        <img className='freecodecamp-logo' src={logo} alt="FreeCodeCamp Logo" />
      </div>
      <div className="main-container">
        <Counter numClicks={count} />
        <Button
          label="Click Here"
          clickButton={true}
          handleClick={handleClick}
        />
        <Button
          label="Reset"
          clickButton={false}
          handleClick={handleReset}
        />
      </div>
    </div>
  );
}

export default App;
