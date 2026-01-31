import React from "react";

function Card() {
  return (
    <>
      <div className="flex w-full flex-col">
        <div className="divider divider-start">Start</div>
        <div className="divider">Default</div>
        <div className="divider divider-end">End</div>
      </div>
    </>
  );
}

export default Card;
