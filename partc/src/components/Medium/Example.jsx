const a = 2;
const b = 3;

export default function Example() {
  return (
    <div>
      <p>{a + b}</p>
      <p>{a > b ? "a is bigger" : "b is bigger or equal"}</p>
      <p>{false && "This text"}</p>
    </div>
  );
}

// Вывод: 
// <p>5</p>
// <p>b is bigger or equal</p>
// <p></p> (пусто)
