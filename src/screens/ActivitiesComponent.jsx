import React from "react";
import SubTitle from "../components/SubTitle";
import Activities from "./Activities";

const ActivitiesComponent = ({ activities, onActivityClick }) => {
  const shouldDo = activities.slice(0, activities.length / 2);  
  const shouldNotDo = activities.slice(activities.length / 2, activities.length )
  const onActivityHandler = (id) => {
    onActivityClick(id);
  }
  return (
    <div>
      <SubTitle subTitle="Some things you could do:" />
      <Activities activities={shouldDo} onActivityClick={onActivityHandler} />
      <SubTitle subTitle="Some things you should not do:" />
      <Activities activities={shouldNotDo} onActivityClick={onActivityHandler}/>
    </div>
  );
};

export default ActivitiesComponent;
