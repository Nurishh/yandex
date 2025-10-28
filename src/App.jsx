import { useState } from "react";
import { Footer } from "./components/footer/Footer";
import "./styles/global.scss";
import Tarify from "./components/tarify/Tarify";
import Bank from "./components/bank/Bank";
import Video from "./components/video/Video";
import TheAnswers from "./components/theAnswers/TheAnswers";

function App() {
  return (
    <>
      <Tarify />
      <Bank/>
      <Video/>
      <TheAnswers/>
      <Footer />
    </>
  );
}

export default App;
