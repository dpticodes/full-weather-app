import WeatherIcon from "./WeatherIcon";
import "./WeatherForecast.css";
import axios from "axios";

export default function WeatherForecast(props) {
  function handleResponse(response) {
    console.log(response.data);
  }
  console.log(props);
  const apiKey = "3c4ba37b00dacafa6bo5t89fa3684eff";
  const latitude = props.coordinates.latitude;
  const longitude = props.coordinates.longitude;
  const apiUrl = `https://api.shecodes.io/weather/v1/forecast?lat=${latitude}&lon=${longitude}&key=${apiKey}&units=metric`;
  axios.get(apiUrl).then(handleResponse);
  return (
    <div className="WeatherForecast">
      <div className="row">
        <div className="col">
          <div className="WeatherForecast-day mb-2">Wed</div>
          <WeatherIcon code="clear-sky-day" size={32} />
          <div className="WeatherForecast-temperatures mt-2">
            <span className="WeatherForecast-temperature-max">9°</span>
            <span className="WeatherForecast-temperature-min">2°</span>
          </div>
        </div>
      </div>
    </div>
  );
}
