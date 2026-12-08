import { useState } from 'react';
import './App.css'

function App() {
  //useStates - vnitrni data aplikace
  const [operand1, setOperand1] = useState("");
  const [operand2, setOperand2] = useState("");
  const [operace, setOperace] = useState("add");

  const [vysledek, setVysledek] = useState(null);
  const [chyba, setChyba] = useState(null);
  
  function spocitej() {
    //nejprve pretypujeme stringy na float
    const op1 = parseFloat(operand1);
    const op2 = parseFloat(operand2);

    //kontrola 
    if(isNaN(op1) || isNaN(op2)) {
      //nemame alespon jeden operand
      setChyba("Zadej platna cisla");
      setVysledek(null);
      //konec 
      return;
    }
    //jestlize se to dostane sem, tak mame oba operandy -> muzeme pocitat
    switch(operace) {
      case "add":
        setVysledek(op1 + op2);
        break;
      case "sub":
        setVysledek(op1 - op2);
        break;
      case "mul":
        setVysledek(op1 * op2);
        break;
      case "div":
        if(op2 === 0) {
          setChyba("Nelze delit 0");
          setVysledek(null);
          //nepokracuju dal
          return;
        }
        setVysledek(op1 / op2);
        break;
      default:
        setChyba("Neznama operace");
        return;
    }
    //kdyz se to dostane sem -> vypocet probehl
    setChyba(null);
  }

  function zobrazVysledek() {
    if((chyba != null) && (vysledek == null)) {
      //mam chybu, nemam vysledek
      return <p class="chyba">{chyba}</p>
    } else if((chyba == null) && (vysledek != null)) {
      //nemam chybu, mam vysledek
      return <p>{vysledek}</p>
    } else {
      //ve vsech ostatnich pripadech nevracej nic
      return null;
    }
  }

  return (
    <div>
      <h1>React Calculator</h1>
      <input 
        type="number"
        value={operand1}
        onChange={(e) => setOperand1(e.target.value)}
        placeholder="prvni operand"
      />&nbsp;
      <select
        value={operace}
        onChange={(e) => setOperace(e.target.value)}
      >
        <option value="add">+</option>
        <option value="sub">-</option>
        {/* Alt + 158 */}
        <option value="mul">×</option>
        {/* Alt + 246 */}
        <option value="div">÷</option>
      </select>&nbsp;
      <input 
        type="number"
        value={operand2}
        onChange={(e) => setOperand2(e.target.value)}
        placeholder="druhy operand"
      />
      <br />
      <br />
      <button
        onClick={spocitej}
      >
        Spočítat
      </button>
      <br />
      {zobrazVysledek()}
    </div>
  )
}

export default App
