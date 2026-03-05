import React from "react";

function App() {
  /* You will need to use many state to keep the inut values and other needs */
  const [a, setA] = React.useState("");
  const [b, setB] = React.useState("");
  const [result, setResult] = React.useState("");



  /* You will need some function to handle the key pressed and button events */
  function handleA(event) {
    setA(event.target.value);
  }

  function handleB(event) {
    setB(event.target.value);
  }

  function onCompute(){
    const isANumber = !isNaN(a);
    const isBNumber = !isNaN(b);
    
    if(!isANumber || !isBNumber){
      return setResult("Error: A and B should be numbers");
    }else{
      setResult(Number(a) + Number(b));  
    }
       
  }

  return (
    <main>
      <h1>Calculator</h1>

      <label>A =</label>
      <input onKeyUp={handleA} />

      <label>B =</label>
      <input onKeyUp={handleB} />

      <label>A + B =</label>

      {/* When Compute button is clicked, this input display the sum of the 2 numbers, or the error message in RED */}
      <input value={result} disabled />
      <button onClick={onCompute}>Compute</button>
    </main>
  );
}

export default App;
