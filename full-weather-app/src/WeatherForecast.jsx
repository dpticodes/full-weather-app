import WeatherIcon from "./WeatherIcon";
import "./WeatherForecast.css";

export default function WeatherForecast() {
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
