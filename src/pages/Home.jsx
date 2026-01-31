import React from "react";

import Login from "../components/Login";
import Welcome from "../components/Welcome";
import Slider from "../components/Slider";
import Card from "../components/Card";

function Home() {
  return (
    <>
      <Welcome />
      <Login />
      <Card />
      /* gallery */ /* reviews */ /* slider */
      <Slider />
    </>
  );
}

export default Home;
