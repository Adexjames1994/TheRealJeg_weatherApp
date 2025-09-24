import React, { useEffect, useState } from "react";
import axios from "axios";

const API_KEY = "5edac857fe71cb72568e23278417bf1a";

const App = () => {
  const [city, setCity] = useState(localStorage.getItem("lastCity") || "");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [unit, setUnit] = useState("metric");
  const [menuOpen, setMenuOpen] = useState(false);

  const fetchWeather = async () => {
    if (!city) return;
    setLoading(true);
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=${unit}`
      );
      setWeather(response.data);
      setError("");
      localStorage.setItem("lastCity", city);
    } catch (error) {
      setError("City not found. Try another!");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") fetchWeather();
  };

  useEffect(() => {
    if (city) fetchWeather();
    // eslint-disable-next-line
  }, [unit]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-400 to-red-500 flex flex-col">
      {/* Navbar */}
      <nav className="w-full bg-white/20 backdrop-blur-md shadow-md">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white">🌤️ TheRealJeg WeatherApp</h1>

          {/* Desktop Links */}
          <ul className="hidden md:flex gap-6 text-white font-medium">
            <li className="hover:text-yellow-300 cursor-pointer">Home</li>
            <li className="hover:text-yellow-300 cursor-pointer">Forecast</li>
            <li className="hover:text-yellow-300 cursor-pointer">About</li>
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white focus:outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✖" : "☰"}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <div className="md:hidden bg-white/10 backdrop-blur-lg px-4 py-3 space-y-2 text-white">
            <p className="hover:text-yellow-300 cursor-pointer">Home</p>
            <p className="hover:text-yellow-300 cursor-pointer">Forecast</p>
            <p className="hover:text-yellow-300 cursor-pointer">About</p>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-6">
        <div className="w-full max-w-md bg-white/20 backdrop-blur-lg rounded-2xl shadow-xl p-6">
          {/* Input Section */}
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="Enter city name"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              onKeyDown={handleKeyPress}
              className="flex-1 p-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              onClick={fetchWeather}
              className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition"
            >
              Get Weather
            </button>
          </div>

          {/* Error */}
          {error && <p className="text-red-500 text-center mt-3">{error}</p>}

          {/* Loading */}
          {loading && (
            <p className="text-center mt-4 animate-pulse text-white">
              Fetching weather...
            </p>
          )}

          {/* Weather Display */}
          {weather && !loading && (
            <div className="mt-6 text-center bg-white/30 p-4 rounded-lg">
              <h2 className="text-2xl font-bold">{weather.name}</h2>
              <p className="text-lg capitalize">
                {weather.weather[0].description}
              </p>
              <div className="flex flex-col sm:flex-row justify-center items-center gap-3 mt-3">
                <img
                  src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                  alt={weather.weather[0].description}
                  className="w-20 h-20"
                />
                <h1 className="text-5xl font-bold">
                  {Math.round(weather.main.temp)}°{unit === "metric" ? "C" : "F"}
                </h1>
              </div>

              {/* Toggle Units */}
              <button
                onClick={() => setUnit(unit === "metric" ? "imperial" : "metric")}
                className="mt-4 px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800 transition"
              >
                Switch to °{unit === "metric" ? "F" : "C"}
              </button>

              {/* Extra Info */}
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="bg-white/20 rounded-lg p-4 shadow">
                  <p className="text-sm">Humidity</p>
                  <h3 className="text-xl font-semibold">
                    {weather.main.humidity}%
                  </h3>
                </div>
                <div className="bg-white/20 rounded-lg p-4 shadow">
                  <p className="text-sm">Wind Speed</p>
                  <h3 className="text-xl font-semibold">
                    {weather.wind.speed} {unit === "metric" ? "m/s" : "mph"}
                  </h3>
                </div>
                <div className="bg-white/20 rounded-lg p-4 shadow">
                  <p className="text-sm">Feels Like</p>
                  <h3 className="text-xl font-semibold">
                    {Math.round(weather.main.feels_like)}°
                    {unit === "metric" ? "C" : "F"}
                  </h3>
                </div>
                <div className="bg-white/20 rounded-lg p-4 shadow">
                  <p className="text-sm">Pressure</p>
                  <h3 className="text-xl font-semibold">
                    {weather.main.pressure} hPa
                  </h3>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
