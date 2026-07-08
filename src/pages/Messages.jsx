import { FaSearch, FaPaperclip, FaSmile, FaMicrophone, FaPaperPlane } from 'react-icons/fa';
import Card from '../components/Card';
import { messagesData } from '../data/messages';
import { useState } from 'react';

export default function Messages() {
  const [activeChat, setActiveChat] = useState(messagesData[0]);

  return (
    <Card className="h-[calc(100vh-140px)] flex flex-col md:flex-row p-0 overflow-hidden" noPadding>
      {/* Sidebar */}
      <div className="w-full md:w-80 border-r border-slate-100 dark:border-slate-800 flex flex-col bg-slate-50/50 dark:bg-slate-800/10 h-full">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800">
          <h2 className="text-xl font-bold mb-4">Messages</h2>
          <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search conversations..." 
              className="w-full pl-10 pr-4 py-2 bg-white dark:bg-darkcard border border-slate-200 dark:border-slate-700 rounded-full focus:ring-2 focus:ring-primary/20 outline-none text-sm"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {messagesData.map((chat) => (
            <div 
              key={chat.id} 
              onClick={() => setActiveChat(chat)}
              className={`p-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3 cursor-pointer transition-colors ${activeChat.id === chat.id ? 'bg-indigo-50 dark:bg-indigo-900/20 border-l-4 border-l-primary' : 'hover:bg-slate-100 dark:hover:bg-slate-800/50 border-l-4 border-l-transparent'}`}
            >
              <img src={chat.avatar} alt={chat.sender} className="w-12 h-12 rounded-full" />
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-1">
                  <h4 className="font-semibold text-slate-800 dark:text-slate-100 truncate">{chat.sender}</h4>
                  <span className="text-xs text-slate-500">{chat.time}</span>
                </div>
                <p className={`text-sm truncate ${chat.unread > 0 ? 'font-semibold text-slate-800 dark:text-slate-200' : 'text-slate-500'}`}>
                  {chat.lastMessage}
                </p>
              </div>
              {chat.unread > 0 && (
                <span className="bg-primary text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {chat.unread}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Chat Window */}
      <div className="flex-1 flex flex-col h-full bg-white dark:bg-darkcard">
        {/* Header */}
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3">
          <img src={activeChat.avatar} alt={activeChat.sender} className="w-10 h-10 rounded-full" />
          <div>
            <h3 className="font-bold text-slate-800 dark:text-slate-100">{activeChat.sender}</h3>
            <p className="text-xs text-success flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-success inline-block"></span> Online
            </p>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {activeChat.history.map((msg, index) => (
            <div key={index} className={`flex ${msg.type === 'sent' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[70%] p-3 rounded-2xl ${
                msg.type === 'sent' 
                  ? 'bg-primary text-white rounded-br-none' 
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-bl-none'
              }`}>
                <p className="text-sm">{msg.text}</p>
                <span className={`text-[10px] mt-1 block ${msg.type === 'sent' ? 'text-indigo-200' : 'text-slate-400'}`}>
                  {msg.time}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/20 flex items-center gap-3">
          <button className="p-2 text-slate-400 hover:text-primary transition-colors"><FaPaperclip /></button>
          <div className="flex-1 relative">
            <input 
              type="text" 
              placeholder="Type your message..." 
              className="w-full bg-white dark:bg-darkcard border border-slate-200 dark:border-slate-700 rounded-full pl-4 pr-10 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 outline-none"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary transition-colors">
              <FaSmile />
            </button>
          </div>
          <button className="p-2 text-slate-400 hover:text-primary transition-colors"><FaMicrophone /></button>
          <button className="p-3 bg-primary text-white rounded-full hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-500/30">
            <FaPaperPlane className="text-sm" />
          </button>
        </div>
      </div>
    </Card>
  );
}
