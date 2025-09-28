import React from "react";
import ReadMore from "../components/ReadMore";

function DeptWeatherInfo() {
  const description =
    "Picture this: an application that doesn't just tell you the weather, but also helps you plan your activities around it. Imagine knowing exactly the perfect day to plan that hike, or when to avoid the outdoor concert due to an unexpected shower. That's exactly what the Dept Weather Planner offers you.<br /> <br />Built with cutting-edge technologies, our weather planner brings you accurate, real-time weather data with a slick and user-friendly interface. But it's not just a weather app; it's an intuitive daily planner that syncs with the weather. With a range of activities to choose from, it suggests the best options based on current and forecasted weather conditions.";

  return (
    <div className="bg-purple-700 text-white p-8 flex flex-col text-left">
      <img
        src="https://dtnl-frontend-case.vercel.app/logo/dept.svg"
        alt="DEPT Logo"
        width={96}
        height={25}
        style={{ filter: "invert(1)" }}
      />
      <h1 className=" text-7xl md:text-5xl mb-4 mt-[105px]">
        DEPT® weather planner
      </h1>
      <div className="mb-4">
        <ReadMore description={description} />
      </div>
    </div>
  );
}

export default DeptWeatherInfo;
