import './App.css'
import Header from './Header.jsx'
import Calendar from './Calendar.jsx'
import Buttons from './Buttons.jsx'
import Week from './Week.jsx'
import { useState } from 'react'

function App() {
  const today = new Date();
  const [month, setMonth ]= useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());
  const incrementMonth = () => {
      if (month === 0) {
      setMonth(11);
      setYear(prev => prev - 1);
      } else {
      setMonth(prev => prev - 1);
      }
  };
  const decrementMonth = () => {
      if (month === 11) {
      setMonth(0);
      setYear(prev => prev + 1);
      } else {
      setMonth(prev => prev + 1);
      }
  };
  return(
    <div>      
      <div className='header-button-container'>
        <Header month={month} year={year}/>
        <Buttons onIncrement={incrementMonth} onDecrement={decrementMonth}/>
      </div>
      <div>
        <Week/>
        <Calendar month={month} year={year}/>
      </div>
      
    </div>
  )
}

export default App
