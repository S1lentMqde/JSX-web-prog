import React from "react";
import Heading from "./components/Heading";
import ProfileCard from "./components/ProfileCard";
import UserInfo from "./components/UserInfo";
import Greeting from "./components/Greeting";
import TopicList from "./components/TopicList";
import Button from "./components/Button";
import InlineBox from "./components/InlineBox";
import Info from "./components/Info";

function App() {
  return React.createElement(
    "div",
    { style: { padding: "20px" } },
    React.createElement(Heading),
    React.createElement(ProfileCard),
    React.createElement(UserInfo),
    React.createElement(Greeting, { name: "Nurlan" }),
    React.createElement(TopicList),
    React.createElement(Button, { label: "Click me" }),
    React.createElement(InlineBox),
    React.createElement(Info)
  );
}

export default App;
