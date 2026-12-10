import React from "react";
import "./App.css";
import Weather from "./Weather";

export default function App() {
  return (
    <div className="App">
      <div className="container">
        <Weather defaultCity="Berlin" />
        <footer>
          This app was created by Deepti Ayyar, is open sourced on{" "}
          <a
            href="https://github.com/dpticodes/full-weather-app/tree/main/full-weather-app"
            target="_blank"
          >
            GitHub
          </a>{" "}
          and hosted on{" "}
          <a href="" target="_blank">
            Netlify
          </a>
          .
        </footer>
      </div>
    </div>
  );
}
