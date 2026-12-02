import { useState } from 'react'
import './App.css'

function App() {
  //useStates
  const [operand1, setOperand1] = useState("");
  const [operand2, setOperand2] = useState("");
  const [operace, setOperace] = useState("add");
  const [vysledek, setVysledek] = useState(null);
  const [chyba, setChyba] = useState(null);

  function pocitej() {
    //stahneme operandy
    const op1 = parseFloat(operand1);
    const op2 = parseFloat(operand2);

    //kontrola 
    if(isNaN(op1) || isNaN(op2)) {
      setChyba("Zadej platna cisla");
      setVysledek(null);
      //nepocitame dal
      return;
    }

    //pokud se to dostane sem, tak mam oba operandy
    //vypocitame vysledek podle operace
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
          setChyba("Nelze delit nulou");
          setVysledek(null);
          return;
        }
        //kdyz to dojde sem, tak nedelime 0
        setVysledek(op1 / op2);
        break;
    }
    setChyba(null);
  }

  function zobrazVysledek() {
    //mam chybu a nemam vysledek
    if((chyba !== null) && (vysledek === null)) {
      return <p class="chyba">{chyba}</p>
    }
    //nemam chybu a mam vysledek
    if((chyba === null) && (vysledek !== null)) {
      return <p>{vysledek}</p>
    }
    //v ostatnich pripadech nevratim nic
    return null;
  }

  return (
    <div>
      <h1>Kalkulačka</h1>
      <input
        type="number"
        placeholder="prvni operand"
        value={operand1}
        onChange={(e) => setOperand1(e.target.value)}
      />&nbsp;
      <select
        value={operace} 
        onChange={(e) => setOperace(e.target.value)}
      >
        <option value="add"> + </option>
        <option value="sub"> - </option>
        <option value="mul"> × </option>
        <option value="div"> ÷ </option>
      </select>&nbsp;
      <input
        type="number"
        placeholder="druhy operand"
        value={operand2}
        onChange={(e) => setOperand2(e.target.value)}
      /><br />
      <button
        onClick={pocitej}
      >
        Spočítat
      </button><br />
      {zobrazVysledek()}
    </div>
  )
}

export default App
