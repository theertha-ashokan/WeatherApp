import { useState } from "react";
import "./App.css";
import useFetch from "./useFetch";

function App() {
  const [city, setCity] = useState("");
  const [weatherdata, setWeather] = useFetch(null);

  return (
    <>
      <div id='color'
        style={{
          minHeight: "100vh",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          padding: "20px",
          fontFamily:'inherit'

        }}
      >
        <h1 className="text-center">Weather Loom</h1>

        {/* Search Bar */}
        <div className="d-flex justify-content-center position-relative mt-3">
          <input
            type="text"
            className="form-control w-75 border rounded-pill pe-5"
            placeholder="Input City Name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            style={{ height: "50px" }}
          />
          <button
            onClick={() =>
              setWeather(
                `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=8ac5c4d57ba6a4b3dfcf622700447b1e&units=metric`
              )
            }
            className="btn btn-primary position-absolute"
            style={{
              height: "40px",
              width: "40px",
              borderRadius: "50%",
              right: "13%",
              top: "50%",
              transform: "translateY(-50%)",
            }}
          >
            <i className="fa-solid fa-magnifying-glass"></i>
            🔎</button>
        </div>

        {/* Temperature */}
        {weatherdata && (
          <h1 className="text-center mt-4" style={{ fontSize: "90px" }}>
            {weatherdata.main.temp}°C
          </h1>
        )}

        {/* Weather Info Cards */}
        <div className="container mt-4">
          <div id="font" className="row g-3">
            <WeatherCard
              icon="fa-droplet"
              title="Humidity"
              value={weatherdata?.main.humidity + "%"}
              
            />
            <WeatherCard
              icon="fa-wind"
              title="Wind"
              value={weatherdata?.wind.speed + " km/h"}
            />
            <WeatherCard
              icon="fa-gauge"
              title="Pressure"
              value={weatherdata?.main.pressure + " hPa"}
            />
          </div>
        </div>

        {/* Additional Info */}
        <div id="picture" className="container mt-4">
          <div
            className="row rounded p-3 text-center"
            style={{ backgroundColor: "rgba(5, 5, 5, 0.61)" }}
          >

            <div className="col-md-3 text-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/869/869869.png"
                alt="Visibility Icon"
                style={{ width: "40px", height: "40px", marginBottom: "5px" }}
              />
              <strong>Visibility</strong>
              <p>{(weatherdata?.visibility / 1000).toFixed(1)} km</p>
            </div>


            <div className="col-md-3 text-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/1163/1163624.png"
                alt="Weather Description Icon"
                style={{ width: "40px", height: "40px", marginBottom: "5px" }}
              />
              <strong>Description</strong>
              <p>{weatherdata?.weather[0]?.description}</p>
            </div>

            <div className="col-md-3 text-center">
              <div style={{ fontSize: "2rem" }}>🌤️</div>
              <strong>Weather</strong>
              <p>{weatherdata?.weather[0]?.main}</p>
            </div>


            <div className="col-md-3 text-center">
              <div style={{ fontSize: "2rem" }}>🌡️</div>
              <strong>Feels like</strong>
              <p>{weatherdata?.main?.feels_like}°C</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}


function WeatherCard({ icon, title, value }) {
  return (
    <div className="col-12 col-md-4">
      <div
        className="card text-center p-3"
        style={{ backgroundColor: "rgba(2, 236, 177, 0.22)" }}
      >
        <i className={`fa-solid ${icon}`} style={{ fontSize: "24px" }}></i>
        <h5 className="mt-2">{title}</h5>
        <p>{value || "--"}</p>
      </div>
    </div>

  );
}


export default App;
