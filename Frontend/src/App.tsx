import axios from "axios";
import { useState } from 'react';
import { useEffect } from "react";
import './App.css'


function App() {
  const [count, setCount] = useState(0)


  
useEffect(() => {
  axios.get('https://localhost:7098/WeatherForecast')
  .then(response => {
    console.log(response.data);
  })
  .catch(error => {
    console.error('Error fetching data:', error);
  })
}, [])

  return (
    <>
      <section id="center">
        <p>hey</p>
        
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
