import React from "react";
import DeptWeatherInfo from "./DeptWeatherInfo";
import WeatherInfo from "../components/WeatherInfo";
import useWeatherData from "../hooks/useWeatherData";
import ActivitiesComponent from "./ActivitiesComponent";
import Forecast from "./Forecast";
import ActivityModal from "../components/ActivityModal";


const WeatherComponent = () => {
  const {
    activities,
    weather,
    forecast,
    activityDetail,
    fetchActivityDetails,
    setActivityDetail,
    error,
    loading,
  } = useWeatherData();

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  const onActivityHandler = (id) => {
    fetchActivityDetails(id);
  };

  return (
    <>
      <div className="max-w-[1440px] mx-auto font-[lato]">
        <div className="grid md:grid-cols-2 min-h-[400px]">
          <div className=" text-white flex flex-col ">
            <div className="bg-purple-700">
              <DeptWeatherInfo />
            </div>
            <Forecast forecast={forecast} />
          </div>
          <div className="bg-gray-50 p-8 flex flex-col justify-center">
            {weather && <WeatherInfo weather={weather} />}
            {activities && (
              <ActivitiesComponent
                activities={activities}
                onActivityClick={onActivityHandler}
              />
            )}
          </div>
        </div>

        <div className="p-8 flex flex-col md:flex-row items-center justify-between bg-gray-50">
          <p className="mb-4 md:mb-0">Want to get a daily forecast?</p>
          <div className="flex space-x-2">
            <input
              type="email"
              placeholder="Enter your e-mail address"
              className="border p-2 rounded w-64"
            />
            <button className="bg-black text-white px-4 py-2 rounded">
              Submit
            </button>
          </div>
        </div>
      </div>

      {activityDetail?.length > 0 &&
        <ActivityModal
          activity={activityDetail[0]}
          onClose={() => setActivityDetail(null)}
        />
      }
    </>
  );
};

export default WeatherComponent;
