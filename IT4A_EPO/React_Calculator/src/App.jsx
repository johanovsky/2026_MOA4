import { useState } from 'react';
import './App.css'

function App() {
  //useStates - stavove promenne kalkulacky
  const [operand1, setOperand1] = useState("");
  const [operand2, setOperand2] = useState("");
  const [operace, setOperace] = useState("add");
  const [vysledek, setVysledek] = useState(null);
  const [chyba, setChyba] = useState(null);

  function spocitat() {
    //pretypujeme obsah operandu na float
    const op1 = parseFloat(operand1);
    const op2 = parseFloat(operand2);

    //kontrola chyb
    if(isNaN(op1) || isNaN(op2)) {
      setChyba("Zadej platna cisla");
      setVysledek(null);
      //konec
      return;
    }

    //jestlize to dojde sem, tak mam oba operandy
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
        //kontrola deleni 0
        if(op2 === 0) {
          setChyba("Nelze delit nulou");
          setVysledek(null);
          return;
        }
        //kdyz to projde sem, tak nedelime nulou -> ok
        setVysledek(op1 / op2);
        break;
      default:
        setChyba("Neznama operace");
        setVysledek(null);
        return;
    }
    //kdyz to dojde az sem tak mam vysledek -> nemam chybu
    setChyba(null);
  }

  function zobrazVysledek() {
    if((chyba != null) && (vysledek == null)) {
      //nemam vysledek a mam chybu
      return <p class="chyba">{chyba}</p>
    }
    else if((chyba == null) && (vysledek != null)) {
      //mam vysledek a nemam chybu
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
      <br /><br />
      <button 
        onClick={spocitat}
      >
        Spocitat
      </button>
      <br />
      {zobrazVysledek()}
    </div>
  )
}

export default App
