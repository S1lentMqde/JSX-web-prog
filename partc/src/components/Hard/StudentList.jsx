import React from "react";

const students = ["Ali", "Aida", "Nurlan"];

export default function StudentList() {
  return React.createElement(
    "ul",
    null,
    students.map((name, index) => React.createElement("li", { key: index }, name))
  );
}
