import SunIcon from "@/assets/icons/sun_icon.png";
import MoonIcon from "../assets/icons/moon_icon.png";
import {
  fahrenheitToCelsius,
  getDateFormat,
} from "../utils/utils";

const ForecastCard = ({ forecastItem }) => {
  const date = getDateFormat(forecastItem.date);
  return (
    <>
      <div class="flex items-center gap-4 px-4 py-3 border-b border-gray-200/70">
        <div class="shrink-0">
          <span class=" text-lg font-bold text-gray-900">
            {date}
          </span>
        </div>

        <div class="flex items-center gap-2 text-gray-700 ml-auto">
          <img
            className="w-[30px] h-[20px]"
            alt="icon"
            src={forecastItem?.condition?.icon == "clear" ? SunIcon : MoonIcon}
          />
          <div class="flex items-center gap-2 text-gray-700">
            <span class="tabular-nums ">
              {forecastItem.metric === "CELCIUS"
                ? forecastItem.minTemp
                : fahrenheitToCelsius(forecastItem.minTemp)}
              °
            </span>
            <span class="text-gray-400 ">/</span>

            <span class="tabular-nums ">
              {forecastItem.metric === "CELCIUS"
                ? forecastItem.maxTemp
                : fahrenheitToCelsius(forecastItem.maxTemp)}
              °
            </span>
          </div>
          <span>💧</span>
          <span class="tabular-nums ">
            {forecastItem.precipitation}mm
          </span>
        </div>

        <span class=" w-14 text-gray-700 text-sm text-right">
          {forecastItem.windDirection}
        </span>

        <span class=" rounded-full text-gray-500 hover:bg-gray-100">▸</span>
      </div>
    </>
  );
};

export default ForecastCard;
