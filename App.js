import React, { useState } from "react";

import Home from "./src/screens/Home";
import Views from "./src/screens/Views";
import Texts from "./src/screens/Texts";
import Buttons from "./src/screens/Buttons";
import Images from "./src/screens/Images";
import Textinput from "./src/screens/Textinput";
import Lists from "./src/screens/Lists";
import Forms from "./src/screens/Forms";
import Calendars from "./src/screens/Calendars";
import DatetimePickers from "./src/screens/DatetimePickers";

export default function App() {
  const [screen, setScreen] = useState("home");

  if (screen === "views") return <Views />;
  if (screen === "texts") return <Texts />;
  if (screen === "buttons") return <Buttons />;
  if (screen === "images") return <Images />;
  if (screen === "textinput") return <Textinput />;
  if (screen === "lists") return <Lists />;
  if (screen === "forms") return <Forms />;
  if (screen === "calendars") return <Calendars />;
  if (screen === "datetimepickers") return <DatetimePickers />;

  return <Home setScreen={setScreen} />;
}
