import logo from './logo.svg';
import './App.css';
import UncontrolledComponent from './UncontrolledComponent';
import { useState } from 'react';
import ControlledForm from './ControlledForm;';
import UserData from './UserData';

function App() {
  const [counter, setCounter]= useState(0)
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
        <UncontrolledComponent counter={counter}/>
        <ControlledForm/>
        <UserData/>
      </header>
    </div>
  );
}

export default App;
