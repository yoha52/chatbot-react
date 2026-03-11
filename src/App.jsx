import { useState} from 'react';
import {ChatInput} from './components/chatInput.jsx';
import {ChatMessages} from './components/chatMessages.jsx';
import './App.css';



function App() {
  const [chatMessages, setChatMessages] = useState([
    //this is the history of chats stored in state
    {
      message: "what i can help you",
      sender: "robot",
      key: "id1",
    },
  ]);
  return (
    <div className="app-container">
      <ChatMessages chatMessages={chatMessages} />
      <ChatInput
        //we lift up ones state and this props were inside chatmessages  before
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>
  );
}

export default App;
