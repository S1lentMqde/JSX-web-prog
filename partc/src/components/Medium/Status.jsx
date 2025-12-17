export default function Status({ isOnline }) {
  return <p>{isOnline ? "Online" : "Offline"}</p>;
}
