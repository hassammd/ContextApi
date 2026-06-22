import { useContext, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import A from "./Components/A";
import B from "./Components/B";
import C from "./Components/C";

function App() {
  return (
    <>
      <div className="bg-cyan-900 p-12">
        <h1 className="text-white">This is context APi</h1>
        <A />
        <B />
        <C />
      </div>
    </>
  );
}

export default App;
