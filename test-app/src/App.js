import logo from './logo.svg';
import './App.css';
import First from './components/First';
import Secend from './components/Secend';
import Third from './components/Third';
import PlusMinas from './components/PlusMinas';
import TryUseState from './components/TryUseState';

function App() {
  return (
    <div className="App">
     {/* <First/> */}
     <PlusMinas/>
     {/* <Secend/> */}
     {/* <Third/> */}
     <TryUseState/>
    </div>
  );
}

export default App;
