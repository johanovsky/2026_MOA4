import { useState } from 'react'
import './App.css'

function App() {
  //useState - stavova promenna
  //aktualni stav pocitadla
  const [pocitadlo, setPocitadlo] = useState(0);
  //prepinac modu double
  const [dvakrat, setDvakrat] = useState(false);

  //konstata - "old school JS"
  const MAX_POCITADLO = 10;
  const MIN_POCITADLO = -10;

  //"old school JS funkce"
  function zvysit() {
    if(pocitadlo < MAX_POCITADLO) {
      if(dvakrat === true) {
        setPocitadlo(pocitadlo + 2);  
      } else {
        setPocitadlo(pocitadlo + 1);
      }
    }
  }

  //"arrow function"
  const snizit = () => {
    if(pocitadlo > MIN_POCITADLO) {
      if(dvakrat === true) {
        setPocitadlo(pocitadlo - 2);
      } else {
        setPocitadlo(pocitadlo - 1);
      }
    }
  };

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

  return (
    <div>
      <h1>My React Counter</h1>
      <p>Aktuální stav pocitadla: {pocitadlo}</p>
      <br />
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
        disabled={pocitadlo == 0}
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
