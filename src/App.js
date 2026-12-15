import logo from './logo.svg';
import logoINFO from './logoINFO.png';
import { Education } from './Education';
import { Hobbies } from './Hobbies';
import { PersonalInfo } from './PersonalInfo';
import './App.css';

function App() {
  return (
    <div className="app">
      <PersonalInfo />
      <Education />
      <Hobbies />
      <header className="App-header">
        <img src={logoINFO} className="infoLogo" alt="xlogo" />
        <img src={logo} className="reactLogo" alt="logo" />
      </header>
    </div>
  );
}

export default App;
