import { useState } from "react"; 
function App() { 
  const [text, setText] = useState(''); // Step 1: Declare state 
  return ( 
    <div> 
      <input 
        value={text} // Step 2: Bind input value to state 
        onChange={(e) => setText(e.target.value)} // Step 3: Update state when input changes 
        placeholder="Type something..." 
      />
      <p>You typed: {text}</p> {/* Step 4: Show updated state */} 
      <div>
        <h1>Hello</h1>
      </div>
    </div> 
  ); 
}

export default App;
