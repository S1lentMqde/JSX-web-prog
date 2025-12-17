import React from "react";

function InlineBox() {
  return React.createElement(
    "div",
    {
      style: {
        padding: "10px",
        borderRadius: "8px",
        border: "1px solid #ccc",
      },
    },
    "Inline styled box"
  );
}

export default InlineBox;
