import React from "react";
import getWeatherByTemp from "../utils/utils";

const WeatherInfo = ({ weather }) => {
  const { temperature, weatherInfo } = weather;
  const weatherInfoDetail = getWeatherByTemp(weatherInfo, temperature.temp);
  return (
    <div className="bg-purple-100 flex justify-start justify-items-center p-6 rounded-lg mb-6 flex-row">
      <p className="text-[80px] font-medium justify-items-center ">
        {temperature.temp}°
      </p>
      <div className="ml-[24px]">
        <p className="mt-2 text-2xl text-left font-medium text-gray-700">
          {weatherInfoDetail.title}
        </p>
        <p className="mt-2 text-lg text-left font-light text-gray-700">
          {weatherInfoDetail.description}
        </p>
      </div>
    </div>
  );
};

export default WeatherInfo;
