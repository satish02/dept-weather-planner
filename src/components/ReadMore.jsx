import React, { useState } from "react";

const ReadMore = ({ description, maxLength = 100 }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleReadMore = () => {
    setIsExpanded(!isExpanded);
  };

  const displayText = isExpanded
    ? description
    : description.slice(0, maxLength) +
      (description.length > maxLength ? "..." : "");

  return (
    <div>
      <p
        className="font-light text-lg"
        dangerouslySetInnerHTML={{ __html: displayText }}
      />
      {description.length > maxLength && (
        <span
          onClick={toggleReadMore}
          className="cursor-pointer hover:underline "
        >
          {isExpanded ? "Read less" : "Read more"}
        </span>
      )}
    </div>
  );
};

export default ReadMore;
