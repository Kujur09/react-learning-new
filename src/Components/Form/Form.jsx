import React from "react";
import DetailsCard from "./DetailsCard";
import { useState } from "react";

const Form = () => {
  const [userName, setUserName] = useState("");
  const [age, setAge] = useState("");
  const [details, setDetails] = useState("");
  const [card, setCard] = useState([]);

  const formHandler = (e) => {
    e.preventDefault();
    console.log(userName, age, details);
    setCard([{ userName, age, details }, ...card]);

    setUserName("");
    setAge("");
    setDetails("");
  };

  const deleteItem = (idx) => {
    let newArr = card.filter((_, index) => index !== idx);

    setCard(newArr);
  };

  return (
    <>
      <form
        onSubmit={(e) => {
          formHandler(e);
        }}
        className="bg-black h-fit rounded w-96 gap-2.5 m-2 p-8 flex flex-col border items-center justify-around"
      >
        <h1>Add Your Details</h1>
        <input
          className="border border-white p-2 w-full rounded text-white"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          type="text"
          placeholder="Enter your Name"
        />
        <input
          className="border border-white p-2 w-full rounded text-white"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          type="text"
          placeholder="Enter your Age"
        />
        <textarea
          className="border border-white p-2 w-full rounded text-white"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          cols="30"
          rows="10"
          placeholder="Enter your details"
        ></textarea>
        <button className="border w-fit p-2 pl-4 pr-4 rounded items-center bg-black text-white font-bold ">
          Submit
        </button>
      </form>

      {/* <br className="border border-t-2" /> */}

      <div className="flex flex-row flex-wrap justify-items-start gap-4 bg-gray-300 w-full">
        {card.length === 0 ? (
          <p className="text-gray-600">
            No cards added yet. Fill the form above!
          </p>
        ) : (
          card.map((item, idx) => {
            return (
              <DetailsCard
                key={idx}
                index={idx}
                userName={item.userName}
                details={item.details}
                age={item.age}
                deleteItem={deleteItem}
              />
            );
          })
        )}
      </div>
    </>
  );
};

export default Form;
