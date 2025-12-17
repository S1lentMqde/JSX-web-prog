import Header from "./components/Header";
import BadComponent from "./components/BadComponent";
import ImageCard from "./components/ImageCard";
import Status from "./components/Status";
import UserCard from "./components/UserCard";
import LoginForm from "./components/LoginForm";
import TodoList from "./components/TodoList";
import Box from "./components/Box";
import Counter from "./components/Counter";
import HtmlBlock from "./components/HtmlBlock";

function App() {
  const todos = [
    { id: 1, text: "Learn JSX" },
    { id: 2, text: "Fix errors" },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <Header />
      <BadComponent />
      <ImageCard />
      <Status isOnline={true} />
      <UserCard name="Nurlan" />
      <LoginForm />
      <TodoList todos={todos} />
      <Box />
      <Counter />
      <HtmlBlock html="<strong>Danger zone</strong>" />
    </div>
  );
}

export default App;
