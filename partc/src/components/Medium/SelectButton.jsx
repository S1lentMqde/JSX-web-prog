export default function SelectButton() {
  function handleSelect(id) {
    console.log("Selected id:", id);
  }

  return <button onClick={() => handleSelect(5)}>Select student</button>;
}
