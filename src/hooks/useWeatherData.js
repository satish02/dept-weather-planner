import { useCallback, useEffect, useState } from "react";
import { getData, getForecastDetailById } from "../services/Api";

export default function useWeatherData() {
  const [activities, setActivities] = useState([]);
  const [weather, setWeather] = useState();
  const [forecast, setForecast] = useState([]);
  const [id, setId] = useState(null);
  const [activityDetail, setActivityDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const API_ACTIVITIES = `/api/get-things-to-do`;
  const API_WEATHER = `/api/get-weather`;
  const API_FORECAST = `/api/get-forecast`;

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError("");

        const [activitiesRes, notRecRes, forecastRes] = await Promise.all([
          getData(API_ACTIVITIES),
          getData(API_WEATHER),
          getData(API_FORECAST),
        ]);

        setActivities(activitiesRes.activities);
        setWeather(notRecRes);
        setForecast(forecastRes.forecast);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const fetchActivityDetails = useCallback(async (id) => {
    try {
      setLoading(true);
      const activityUrl = `/api/get-things-to-do?id=${id}`;
      const data = await getForecastDetailById(activityUrl);
      setId(id);
      setActivityDetail(data.activities);
    } catch (err) {
      setError(`Failed to get activity detail for ${id}`);
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    weather,
    activities,
    forecast,
    activityDetail,
    fetchActivityDetails,
    setActivityDetail,
    loading,
    error,
  };
}
