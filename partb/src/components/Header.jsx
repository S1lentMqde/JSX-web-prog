function Header() {
  function handleClick() {
    alert("Hello");
  }

  return (
    <div className="header">
      <h1 onClick={handleClick}>Welcome</h1>
    </div>
  );
}

export default Header;
