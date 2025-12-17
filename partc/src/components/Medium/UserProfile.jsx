export default function UserProfile({ name, age, group }) {
  return (
    <div>
      <h3>{name}</h3>
      <p>Age: {age}</p>
      <p>Group: {group}</p>
    </div>
  );
}

// Пример использования в App.jsx:
// <UserProfile {...user} />
// <UserProfile name={user.name} age={user.age} group={user.group} />
