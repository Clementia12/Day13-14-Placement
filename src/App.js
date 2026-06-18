import logo from './logo.svg';
import './App.css';
import Compute from './compute.js';
import Effecthook from './effect.js';
import App1 from './App1';
import naure from './images/naure.jpg';
import { Dependencyarray } from './dependency.js';
export const App=()=> {
  return (
    <div>
  {/* <center><h1>Beautiful Nature</h1></center> */}
  {/* <center><img src={naure} width={300}></img></center> */}
  {/* <Compute /> */}
  {/* <Effecthook /> */}
  <Dependencyarray />
  {/* <App1 /> */}
  </div>
  );
}

//export default App;
