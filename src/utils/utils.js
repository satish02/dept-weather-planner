export default function getWeatherByTemp(weatherInfo, temp) {
  const weather = weatherInfo.find(
    (item) =>
      (item.minTemp === null || temp >= item.minTemp) &&
      (item.maxTemp === null || temp <= item.maxTemp)
  );

  if (!weather) return null;

  return {
    ...weather,
    title: weather.title.replace("{{ CELCIUS }}", temp),
  };
}

export function getDateFormat(dateStr) {
  const date = new Date(dateStr);
  const options = { weekday: "long", day: "numeric", month: "short" };
  let formatted = new Intl.DateTimeFormat("en-GB", options).format(date);
  return formatted;
}

export function fahrenheitToCelsius(f) {
  return Math.round(((f - 32) * 5) / 9);
}