import React from "react";

const SubTitle = ({ subTitle, styleProps='' }) => {
  return (
    <p className={`font-[lato] text-2xl font-medium text-left mb-2 ${styleProps}`}>{subTitle}</p>
  );
};

export default SubTitle;
