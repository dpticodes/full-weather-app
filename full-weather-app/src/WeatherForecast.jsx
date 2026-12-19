import { useState, useEffect } from "react";
import WeatherForecastDay from "./WeatherForecastDay";
import "./WeatherForecast.css";
import axios from "axios";

export default function WeatherForecast(props) {
  let [loaded, setLoaded] = useState(false);
  let [forecast, setForecast] = useState(null);

  //to update the forecast when the coordinates change use "useEffect"
  useEffect(() => {
    setLoaded(false);
  }, [props.coordinates]);

  //function created to handle all the responses//
  function handleResponse(response) {
    setForecast(response.data.daily);
    setLoaded(true);
  }

  function load() {
    const apiKey = "3c4ba37b00dacafa6bo5t89fa3684eff";
    const latitude = props.coordinates.latitude;
    const longitude = props.coordinates.longitude;
    const apiUrl = `https://api.shecodes.io/weather/v1/forecast?lat=${latitude}&lon=${longitude}&key=${apiKey}&units=metric`;
    axios.get(apiUrl).then(handleResponse);
  }

  if (loaded) {
    console.log(forecast);
    return (
      <div className="WeatherForecast">
        <div className="row">
          {forecast.map(function (dailyForecast, index) {
            if (index < 5) {
              return (
                <div className="col" key={index}>
                  <WeatherForecastDay data={dailyForecast} />
                </div>
              );
            } else {
              return null;
            }
          })}
        </div>
      </div>
    );
  } else {
    load();
    return null;
  }
}
//two ways of showing multiple days forecast
// 1 to duplicate <div className="col">
// <WeatherForecastDay data={forecast[0]} />
// </div> multiple times
// 2 to creaate a loop : we will do the second one
