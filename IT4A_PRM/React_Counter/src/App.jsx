import { useState } from 'react'
import './App.css'

function App() {
  //stavova promenna -> useStates
  //aktualni stav pocitadla
  const [pocitadlo, setPocitadlo] = useState(0);
  //aktualni mod pocitadla
  const [dvakrat, setDvakrat] = useState(false);

  //klasicka "old school" JS konstanta
  const MAX_POCITADLO = 10;
  const MIN_POCITADLO = -10;

  //klas. JS funkce
  function zvysit() {
    if(pocitadlo < MAX_POCITADLO) {
      if(dvakrat === true) {
        setPocitadlo(pocitadlo + 2);  
      } else {
        setPocitadlo(pocitadlo + 1);
      }
    }
  }

  /*
  function snizit() {
    if(pocitadlo > MIN_POCITADLO) {
      if(dvakrat === true) {
        setPocitadlo(pocitadlo - 2);  
      } else {
        setPocitadlo(pocitadlo - 1);
      }
    }
  }
  */

  //arrow function
  const snizit = () => {
    if(pocitadlo > MIN_POCITADLO) {
      if(dvakrat === true) {
        setPocitadlo(pocitadlo - 2);  
      } else {
        setPocitadlo(pocitadlo - 1);
      }
    }
  };

  return (
    <div>
      <h1>React Counter</h1>
      <p>Aktuální hodnota počítadla: {pocitadlo}</p> 
      <button 
        onClick={zvysit}
        disabled={pocitadlo >= MAX_POCITADLO}
      >
        Zvýšit
      </button>&nbsp;&nbsp;
      <button 
        onClick={snizit}
        disabled={pocitadlo <= MIN_POCITADLO}
      >
        Snížit
      </button><br /><br />
      <button 
        onClick={() => setPocitadlo(0)}
        disabled={pocitadlo === 0}
      >
        Reset
      </button><br /><br />
      Double: <input
        type="checkbox"
        checked={dvakrat}
        onChange={() => setDvakrat(!dvakrat)}
      />
    </div>
  )
}

export default App
