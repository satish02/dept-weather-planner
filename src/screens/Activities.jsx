import ActivitiesCard from "../Components/ActivitiesCard";

const Activities = ({ activities, onActivityClick }) => {
  const onActivityHandler = (id) => {
      onActivityClick(id);
  }
  return (
    <ul className="space-y-4 mb-6">
      {activities.map((activity, i) => (
        <ActivitiesCard activity={activity} onActivityItemClick={onActivityHandler} />
      ))}
    </ul>
  );
};

export default Activities;
