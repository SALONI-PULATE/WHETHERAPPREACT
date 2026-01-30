import './App.css'
import React, { useState } from "react";
import cloudsImg from './assets/images/clouds.png'
import humidityImg from './assets/images/humidity.png'
import windImg from './assets/images/wind.png'



function App() {

  const[city,setCity] = useState('')
  const[data ,setData] = useState(null)

  const API_KEY = '6b47af8bd92bc85bb9420d9d5189918c'

  const API_URL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=
  ${API_KEY}`
  
  function handleChange(event){
    setCity(event.target.value)
  }
 function fetchData(){
  fetch(API_URL)
  .then(response => response.json())
  .then(data => setData(data))
  .catch(error => console.log(error))
 }

  return (
    <div className="card">
      <div className="search">
        <input
          type="text"
          placeholder="Enter City Name"
          onChange={handleChange}
          value={city}
        />
        <button>🔍</button>
      </div>

      <div className="error">
        <p>❌ Invalid city name</p>
      </div>
      {data && 
      <div className="weather">
        <div className="weather-icon">
          <img src={cloudsImg} alt="weather icon" />
        </div>
        <h1 className="temp">{data.main.temp}C</h1>
        <h2 className="city">{data.name}</h2>

        <div className="details">
          <div className="col">
            <div>
              <p className="humidity">{data.main.humidity}%</p>
              <p>Humidity</p><br></br>
              <img src={humidityImg} alt="" height="50"/>
            </div>
          </div>
          <div className="col">
            <div>
              <p className="wind">{data.main.wind} km/h</p>
              <p>Wind Speed</p>
              <img src={windImg} alt="" height="50"/>
            </div>
          </div>
        </div>
      </div>}
    </div>
  );
}

export default App;
