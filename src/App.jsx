import { useState } from "react";

function App() {
  const [calresult, setCalresult] = useState("");
  const [calculated, setCalculated] = useState(false);

  const display = (value) => {
    if (calculated) {
      setCalresult(value);
      setCalculated(false);
    } else {
      setCalresult((prev) =>
        prev === "ERROR!" ? value : prev + value
      );
    }
  };

  const clearAll = () => {
    setCalresult("");
    setCalculated(false);
  };

  const backSpace = () => {
    setCalresult((prev) => prev.slice(0, -1));
  };

  const evalExpr = () => {
    try {
      setCalresult(eval(calresult).toString());
      setCalculated(true);
    } catch (error) {
      setCalresult("ERROR!");
      setCalculated(true);
    }
  };

  const Button = ({ label, onClick, className }) => (
    <button
      onClick={onClick}
      className={`rounded-xl font-bold text-lg shadow-md transition active:scale-95 ${className}`}
    >
      {label}
    </button>
  );

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="w-[340px] p-5 rounded-2xl shadow-2xl bg-gradient-to-r from-blue-300 to-indigo-400">


        <input
          value={calresult}
          readOnly
          placeholder="0"
          className="w-full h-14 mb-5 text-right text-2xl px-3 rounded-lg bg-blue-100 shadow-inner outline-none"
        />

        <div className="grid grid-cols-4 gap-3 mb-3">
          <Button label="7" onClick={() => display("7")} className="bg-white" />
          <Button label="8" onClick={() => display("8")} className="bg-white" />
          <Button label="9" onClick={() => display("9")} className="bg-white" />
          <Button label="÷" onClick={() => display("/")} className="bg-yellow-300" />
        </div>


        <div className="grid grid-cols-4 gap-3 mb-3">
          <Button label="4" onClick={() => display("4")} className="bg-white" />
          <Button label="5" onClick={() => display("5")} className="bg-white" />
          <Button label="6" onClick={() => display("6")} className="bg-white" />
          <Button label="×" onClick={() => display("*")} className="bg-yellow-300" />
        </div>

        <div className="grid grid-cols-4 gap-3 mb-3">
          <Button label="1" onClick={() => display("1")} className="bg-white" />
          <Button label="2" onClick={() => display("2")} className="bg-white" />
          <Button label="3" onClick={() => display("3")} className="bg-white" />
          <Button label="-" onClick={() => display("-")} className="bg-yellow-300" />
        </div>


        <div className="grid grid-cols-4 gap-3 mb-3">
          <Button label="AC" onClick={clearAll} className="bg-black text-white" />
          <Button label="0" onClick={() => display("0")} className="bg-white" />
          <Button label="." onClick={() => display(".")} className="bg-white" />
          <Button label="+" onClick={() => display("+")} className="bg-yellow-300" />
        </div>

  
        <div className="grid grid-cols-2 gap-3">
          <Button label="Clear" onClick={backSpace} className="bg-gray-700 text-white" />
          <Button label="=" onClick={evalExpr} className="bg-green-500 text-white" />
        </div>

      </div>
    </div>
  );
}

export default App;