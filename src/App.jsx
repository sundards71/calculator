import { useState } from "react";
import { explainExpression } from "./lib/ai";

function App() {

//expression
  const [expr, setExpr] = useState("")

// result
  const [result, setResult] = useState("")

//AI msg
  const [aiMsg, setAiMsg] = useState("")

//load true while we wait for AI msg
  const [loading, setLoading] = useState(false)


  const handleClick = (value) => {
    setExpr((prev) => prev + value)
    console.log(expr)
  }

  const handleClear = () => {
    setExpr("")
    setResult("")
    setAiMsg("Type an expression, then press =")
  }
  
  const handleBackspace = () =>{
    setExpr((prev) => prev.slice(0, -1))
  }

  const handleEqual = () => {
    try{
      const value = eval(expr)
      setResult(value.toString())
      setAiMsg("Now Click Ask AI to steps!")
    }catch{
      setResult("Error")
    }
  }

  const handleAskAI = async () => {
    console.log("AI")
    setLoading(true)
    const text = await explainExpression(expr, result) 
    setAiMsg(text)
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-700 to-indigo-900">
      <div className="max-w-6xl px-6 py-10 mx-auto">
        <div>
          <h1 className="text-white text-lg font-semibold">AI Calculator</h1>
        </div>

      {/*two col*/}

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-xl p-6 ">
          
      {/*display*/}
      
          
          <div className="mb-4">
            <div className="text-white/60 text-xs uppercase">Expression</div>
            <div className="text-white text-lg min-h-[40px]">{expr|| "0"}</div>

            <div className="h-px bg-white/10 my-3"></div>
            <div className="text-white/60 text-xs uppercase">Result</div>
            <div className="text-white text-lg min-h-[40px]">{result || "0"}</div>
          </div>

      {/*keypad*/}
          <div className="grid grid-cols-4 gap-3">
      
      {/*row1*/}

            <button className="btn danger" onClick={handleClear}>C</button>
            <button className="btn" onClick={handleBackspace}>B</button>
            <button className="btn" onClick={() => handleClick("%")}>%</button>
            <button className="btn" onClick={() => handleClick("/")}>÷</button>
          
      {/*row2*/}

            <button className="btn" onClick={() => handleClick("7")}>7</button>
            <button className="btn" onClick={() => handleClick("8")}>8</button>
            <button className="btn" onClick={() => handleClick("9")}>9</button>
            <button className="btn" onClick={() => handleClick("*")}>×</button>

      {/*row3*/}

            <button className="btn" onClick={() => handleClick("4")}>4</button>
            <button className="btn" onClick={() => handleClick("5")}>5</button>
            <button className="btn" onClick={() => handleClick("6")}>6</button>
            <button className="btn" onClick={() => handleClick("-")}>-</button>
        
      {/*row4*/}

            <button className="btn" onClick={() => handleClick("1")}>1</button>
            <button className="btn" onClick={() => handleClick("2")}>2</button>
            <button className="btn" onClick={() => handleClick("3")}>3</button>
            <button className="btn" onClick={() => handleClick("+")}>+</button>

      {/*row4*/}

            <button className="btn col-span-2" onClick={() => handleClick("0")}>0</button>
            <button className="btn" onClick={() => handleClick(".")}>.</button>
            <button className="btn" onClick={handleEqual}>=</button>


          </div>

        </div>

        {/*AI explain*/}
        <div className="bg-white/10 rounded-3xl shadow-xl p-6 relative">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-white font-semibold">AI Explain</h2>
            <button className="btn ai" 
            onClick={handleAskAI}
            disabled={loading}>
            {loading ? "Thinking..." : "Ask AI"}</button>
          </div>

          <p className="text-white/90 text-sm min-h-[180px]">{aiMsg}</p>

        {/*bottom text*/}

        <div className="w-full text-center text-white/40 text-sm absolute bottom-5 left-1/2 -translate-x-1/2">
          Privacy: We only send the final expression and result when you click "Ask AI"
        </div>




        </div>
      
      
      </div> 
      
      
      </div>

      
    </div>
  );
}

export default App;
