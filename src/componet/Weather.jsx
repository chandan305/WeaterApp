// import React from 'react'

import { useEffect, useRef, useState } from "react";
import { weather } from "../assets/assets";

const Weather = () => {
  const inputRef = useRef();

  const [wedata, setWedata] = useState(false);

  const allIcons = {
    "01d": weather.clear_png,
    "01n": weather.clear_png,

    "02d": weather.cloud_png,
    "02n": weather.cloud_png,

    "03d": weather.cloud_png,
    "03n": weather.cloud_png,

    "04d": weather.drizzle_png,
    "04n": weather.drizzle_png,

    "09d": weather.rain_png,
    "09n": weather.rain_png,

    "10d": weather.rain_png,
    "10n": weather.rain_png,

    "11d": weather.snow_png,
    "11n": weather.snow_png,
  };

  const search = async (city) => {
    if (city === "") {
      alert("Please search city there");
    }

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${"91166b1225cdee294c17710fc3808f18"}`,
      );
      const data = await response.json();

      // if any user type wrong city name then given a alert into ui
      if(!response.ok){
        alert(data.message)
        return
      }

      console.log(data);

      const icon = allIcons[data.weather[0].icon] || weather.clear_png;
      setWedata({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temerature: Math.floor(data.main.temp),
        location: data.name,
        icon: icon,
      });
    } catch (error) {
      setWedata(false);
      console.error(error + "there are missing data")
    }
  };

  useEffect(() => {
    search("America");
  }, []);

  return (
    <div className="flex flex-col items-center place-self-center md:rounded-2xl p-20 bg-blue-900">
      <div className="flex items-center gap-3">
        <input
          ref={inputRef}
          className="h-10 w-60 border-none outline-none rounded-3xl text-sm pl-4 text-gray-950 bg-white"
          type="search"
          placeholder="Seach here"
        />
        <img
          onClick={() => search(inputRef.current.value)}
          className="w-10 h-10 p-3 rounded-3xl bg-white cursor-pointer"
          src={weather.search_png}
          alt=""
        />
       </div> 
        {/* error case */}
        {wedata ? (
          <>
            {/* weather images */}
            <img className="w-40" src={wedata.icon} alt="" />
            <p className="text-white pt-8 text-7xl">{wedata.temerature}°C</p>
            <p className=" text-white pt-3 text-5xl">{wedata.location}</p>

            {/* weather data */}

            <div className="flex w-full mt-20 justify-between text-white">
              <div className="flex items-start gap-3 text-2xl">
                <img className="w-7 mt-2" src={weather.humidity_png} alt="" />
                <div className="">
                  <p className="text-base">{wedata.humidity} %</p>
                  <span className=" block text-base">humidity</span>
                </div>
              </div>
              <div className="flex items-start gap-3 text-2xl">
                <img className="w-7 mt-2" src={weather.wind_png} alt="" />
                <div className="">
                  <p className="text-base">{wedata.windSpeed} km/h</p>
                  <span className="block text-base">Wind Speed</span>
                </div>
              </div>
            </div>
          </>
        ) : (
          <></>
        )}
      </div>
  );
};

export default Weather;
