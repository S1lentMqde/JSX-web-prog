import React from "react";

const name = "Nurlan";
const age = 42;

function UserInfo() {
  return React.createElement(
    "p",
    null,
    name,
    " is ",
    age,
    " years old."
  );
}

export default UserInfo;
