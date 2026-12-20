import React, { useState, useMemo } from 'react';
import Addition from './components/Addition';
import Counter from './components/Counter';
import History from './components/History';
import Squarer from './components/Squarer';
import './styles.css';

export default function App() {
  const [title, setTitle] = useState('my-minimal-app');
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  const sum = useMemo(() => a + b, [a, b]);
  const [history, setHistory] = useState([]);

  const saveCalculation = () => {
    const curA = a;
    const curB = b;
    const curSum = sum;
    setHistory((list) => [
      ...list,
      { id: Date.now(), a: curA, b: curB, sum: curSum, square: curSum * curSum },
    ]);
  };

  const deleteCalculation = (id) => {
    setHistory((list) => list.filter((item) => item.id !== id));
  };

  const clearHistory = () => {
    setHistory([]);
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
      <History items={history} onRemoveItem={(e) => deleteCalculation(e)} onClearAll={clearHistory} />
      {/* Angular <router-outlet> — replace with <Outlet /> when routing is configured */}
      </>
  );
}
