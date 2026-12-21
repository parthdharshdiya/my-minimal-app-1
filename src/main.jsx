import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import "./styles.css";
import { CalculatorServiceProvider } from "./context/CalculatorServiceContext";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>
    <CalculatorServiceProvider><App /></CalculatorServiceProvider>
  </React.StrictMode>
);
