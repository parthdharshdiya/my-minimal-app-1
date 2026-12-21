import React, { useState, useMemo } from 'react';
import { useCalculatorService } from './context/CalculatorServiceContext';
import Addition from './components/Addition';
import Counter from './components/Counter';
import History from './components/History';
import Squarer from './components/Squarer';
import Stats from './components/Stats';
import './styles.css';

export default function App() {
  const calc = useCalculatorService();
  const [title, setTitle] = useState('my-minimal-app');
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  const sum = useMemo(() => a + b, [a, b]);

  const saveCalculation = () => {
    calc.addRecord(a, b, sum);
  };

  const deleteCalculation = (id) => {
    calc.removeRecord(id);
  };

  const clearHistory = () => {
    calc.clearAll();
  };

  return (
      <>
      <h1>Hello, {title}</h1>
      <Counter />
      <div style={{ marginTop: "20px" }}>
        <Addition a={a} onAChange={setA} b={b} onBChange={setB} sum={sum} />
        <button onClick={saveCalculation}>Save Result</button>
        <Squarer a={a} b={b} sum={sum} />
      </div>
      <Stats />
      <History items={calc.history} onRemoveItem={(e) => deleteCalculation(e)} onClearAll={clearHistory} />
      {/* Angular <router-outlet> — replace with <Outlet /> when routing is configured */}
      </>
  );
}
