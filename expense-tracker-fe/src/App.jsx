import "tailwindcss";
import { useState } from 'react';
import './index.css'

function App() {
  const[amount, setAmount] = useState("");
  const handleSave = () => {
    console.log("Saved amount:", amount);
    setAmount('');
  };
  
  return (
    <div className='p-2 flex flex-col items-center'>
      <h1 className="text-3xl mb-8 font-bold">Expense Tracker</h1>
      <div className='flex gap-8'>
        <input 
          type="number"
          value={amount}
          onChange={(e) => {
            setAmount(e.target.value);
          }}
          className='input'
          placeholder="Enter Amount"
          />
        <button className='bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-lg transition-colors duration-200 gap-8' onClick={handleSave} >Save</button>
      </div>
    </div>
  );
};

export default App;
