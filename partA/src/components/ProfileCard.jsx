import React from "react";

function ProfileCard() {
  return React.createElement(
    "div",
    { className: "card" },
    React.createElement("h2", null, "Profile"),
    React.createElement("p", null, "Welcome to your profile page.")
  );
}

export default ProfileCard;
