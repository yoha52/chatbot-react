import { useEffect } from 'react';
import {ChatMessage} from './chatMessage.jsx';
import {useRef} from 'react';
import './Chatmessage.css';
export function ChatMessages({ chatMessages }) {
  const chatMessagesRef = useRef();
 useEffect(() => {
    const containerElem = chatMessagesRef.current;
    if (containerElem) {
      containerElem.scrollTop = containerElem.scrollHeight;
    }
  }, [chatMessages]);
  //the array inside use effect is a dependency array which conteols how often the useEffect runs
  return (
    <div className="chat-messages-container" ref={chatMessagesRef}>
      {" "}
      {chatMessages.map((chatMessages) => {
        return (
          // it is not one component is it many component  and it the size of the array of chatMessages state array array
          <ChatMessage
            key={chatMessages.key}
            message={chatMessages.message}
            sender={chatMessages.sender}
          />
        );
      })}
    </div>
  );
}
  