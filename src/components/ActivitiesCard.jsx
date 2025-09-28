import React from "react";

const ActivitiesCard = ({ activity, onActivityItemClick }) => {
  
  return (
    <li key={activity.id} className="flex space-x-4" onClick={() => onActivityItemClick(activity.id)}>
      <div className="w-[109px] h-[109px] border rounded aspect-square">
        <img
          src={activity.mainImageUrl}
          alt={activity.title}
          className="w-full h-full object-cover rounded"
        />
      </div>
      <div className="items-center self-center">
        <h4 className=" text-2xl font-medium text-left">{activity.title}</h4>
        <p className="text-lg font-light text-left text-gray-600">
          {activity.shortDescription}
        </p>
      </div>
    </li>
  );
};

export default ActivitiesCard;
