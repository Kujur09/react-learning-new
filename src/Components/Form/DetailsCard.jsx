import React from "react";

const DetailsCard = (props) => {
  const handelDelete = () => {
    props.deleteItem(props.index);
  };
  // console.log(props);
  return (
    <div className="text-white bg-gray-500 border w-46 h-72 rounded p-2 flex flex-col items-center justify-center align-top gap-1">
      <h1>{props.userName}</h1>
      <h3>{props.age}</h3>
      <p>{props.details}</p>
      <div className="mt-25 bg-red-400 pl-4 pr-4 p-2 rounded hover:bg-red-500 font-bold">
        <button onClick={() => handelDelete()}>Delete</button>
      </div>
    </div>
  );
};

export default DetailsCard;
