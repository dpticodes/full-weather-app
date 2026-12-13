import "./App.css";
import Weather from "./Weather";

export default function App() {
  return (
    <div className="App">
      <div className="container">
        <Weather defaultCity="Berlin" />
        <footer>
          This app was created by{" "}
          <a
            href="https://dpticodes.de/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Deepti Ayyar
          </a>
          , is open sourced on{" "}
          <a
            href="https://github.com/dpticodes/full-weather-app/tree/main/full-weather-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>{" "}
          and hosted on{" "}
          <a
            href="https://happyskies.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Netlify
          </a>
          .
        </footer>
      </div>
    </div>
  );
}
