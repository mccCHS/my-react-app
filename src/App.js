import logo from './logo.svg';
import photo from './genericPhoto.png';
import logoINFO from './logoINFO.png';
import './App.css';
import PersonalInfo from './PersonalInfo';
import Education from './Education';
import Hobbies from './Hobbies';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logoINFO} className="infoLogo" alt="xlogo" />
        <img src={logo} className="reactLogo" alt="logo" />
      </header>
      <main>
        <PersonalInfo
          headerTitle="Personal Info"
          name="Caden Sedlacek"
          photo={{ me: photo, width: '150px' }}
          description="I am amazing at piracy."
        />
        <Education
          headerTitle="Education"
          description="High school: still in high school."
        />
        <Hobbies
          headerTitle="Hobbies"
          description="Piracy, bootlegging CDs, and playing my bass guitar."
        />
      </main>
    </div>
  );
}

export default App;
