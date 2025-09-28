import ForecastCard from "../components/ForecastCard";
import SubTitle from "../components/SubTitle";


const Forecast = ({ forecast }) => {
  return (
    <div className="mt-[95] ml-2">
      <SubTitle subTitle="Upcoming 5 days" styleProps={"text-black px-4"} />
      <ul className="space-y-3">
        {forecast.map((f) => {
          return (
            <div key={f.id}>
              <ForecastCard key={f.id} forecastItem={f} />
            </div>
          );
        })}
      </ul>
    </div>
  );
};
export default Forecast;