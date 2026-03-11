import robot from "../assets/robot.png";
import user from "../assets/user.png";
import './Chatmessage.css';
export function ChatMessage({ message, sender }) {
  return (
    <div
      className={
        sender === "user" ? "chat-message-user " : "chat-message-robot"
      }
    >
      {sender === "robot" && <img src={robot} width="50" />}
      <div className="chat-message-text">{message}</div>
      {sender === "user" && <img src={user} width="50" />}
    </div>
  );
}