import React from "react";

// Easy
import TitleElement from "./components/Easy/TitleElement";
import GreetingName from "./components/Easy/GreetingName";
import Header from "./components/Easy/Header";
import Greeting from "./components/Easy/Greeting";
import Avatar from "./components/Easy/Avatar";
import Clicker from "./components/Easy/Clicker";
import ProfileCard from "./components/Easy/ProfileCard";
import Title from "./components/Easy/Title";

// Medium
import CardElement from "./components/Medium/CardElement";
import StudentCard from "./components/Medium/StudentCard";
import CourseInfo from "./components/Medium/CourseInfo";
import Status from "./components/Medium/Status";
import Notification from "./components/Medium/Notification";
import TaskList from "./components/Medium/TaskList";
import SelectButton from "./components/Medium/SelectButton";
import WarningBox from "./components/Medium/WarningBox";
import Info from "./components/Medium/Info";
import CardUsage from "./components/Medium/CardUsage";
import UserProfile from "./components/Medium/UserProfile";
import Access from "./components/Medium/Access";
import NameInput from "./components/Medium/NameInput";
import Dashboard from "./components/Medium/Dashboard";
import Example from "./components/Medium/Example";

// Hard
import StudentList from "./components/Hard/StudentList";
import HtmlBlock from "./components/Hard/HtmlBlock";

function App() {
  const todos = [
    { id: 1, title: "Learn JSX" },
    { id: 2, title: "Practice components" },
  ];

  const notifications = ["New course available"];
  const user = { name: "Aida", age: 19, group: "FE-01" };

  return (
    <div style={{ padding: "20px" }}>
      {/* Easy */}
      <TitleElement />
      <GreetingName />
      <Header />
      <Greeting />
      <Avatar />
      <Clicker />
      <ProfileCard name="Nurlan" />
      <Title />

      {/* Medium */}
      <CardElement />
      <StudentCard name="Ali" group="X" />
      <CourseInfo title="React Basics" credits={3} />
      <Status isOnline={true} />
      <Notification count={2} />
      <TaskList tasks={todos} />
      <SelectButton />
      <WarningBox />
      <Info />
      <CardUsage />
      <UserProfile {...user} />
      <Access isAdmin={true} />
      <NameInput />
      <Dashboard user={user} notifications={notifications} />
      <Example />

      {/* Hard */}
      <StudentList />
      <HtmlBlock html="<strong>Danger zone</strong>" />
    </div>
  );
}

export default App;
