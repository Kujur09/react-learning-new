import "./App.css";
// import { Counter } from "./Components/Counter/Counter.jsx";
import { Card } from "./Components/Cards/Card.jsx";
import { data } from "../src/Components/Cards/data.jsx";
import Form from "./Components/Form/Form.jsx";

// function App() {
//   console.log(data);
//   return (
//     <div className="app">
//       {data.map((item) => {
//         return (
//           <Card
//             companyLogo={item.companyLogo}
//             companyName={item.companyName}
//             daysPosted={item.daysPosted}
//             designation={item.designation}
//             location={item.location}
//             pay={item.pay}
//             tag1={item.tag1}
//             tag2={item.tag2}
//           />
//         );
//       })}

//       {/* <Counter /> */}
//     </div>
//   );
// }

import React from "react";

const App = () => {
  return (
    <div className="bg-black h-890 p-4 rounded">
      <Form />
    </div>
  );
};

export default App;
