import { useState, useEffect, useRef } from "react";
import "./App.css";
import Login from "./login";
import Signup from "./signup";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [activeMenu, setActiveMenu] = useState("Customer Support");
  const [showProfile, setShowProfile] = useState(false);
  const [page, setPage] = useState("dashboard");
  const [customers, setCustomers] = useState([]);
  const [stats, setStats] = useState(null);

  const messagesEndRef = useRef(null);

  const logoutUser = () => {
    setPage("login");
    setShowProfile(false);
  };

  useEffect(() => {
    fetch("http://localhost:5000/api/customers")
      .then((res) => res.json())
      .then((data) => setCustomers(data))
      .catch((err) => console.log(err));

    fetch("http://localhost:5000/api/stats")
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    const savedMessages = localStorage.getItem("chatMessages");

    if (savedMessages) {
      setMessages(JSON.parse(savedMessages));
    } else {
      setMessages([
        { type: "ai", text: "Hello 👋 How can I help you today?" },
        { type: "user", text: "I need customer support automation." },
      ]);
    }
  }, []);

  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem("chatMessages", JSON.stringify(messages));
    }
  }, [messages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const newChat = () => {
    localStorage.removeItem("chatMessages");

    setMessages([
      {
        type: "ai",
        text: "Hello 👋 How can I help you today?",
      },
    ]);

    setInput("");
    setTyping(false);
  };

  const sendMessage = () => {
    if (input.trim() === "") return;

    const userMessage = {
      type: "user",
      text: input,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    const replies = [
      "Hello 👋 How can I help you today?",
      "Our support team is available 24/7.",
      "Pricing starts from $29/month.",
      "We provide AI automation solutions.",
      "Would you like to schedule a demo?",
    ];

    const randomReply = replies[Math.floor(Math.random() * replies.length)];
    const userText = input.toLowerCase();

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      let replyText = randomReply;

      if (userText.includes("shopify")) {
        replyText =
          "Yes! This platform supports Shopify automation, refunds, order tracking, and customer support.";
      } else if (userText.includes("price")) {
        replyText =
          "Our pricing starts from $29/month depending on automation features.";
      } else if (userText.includes("support")) {
        replyText =
          "AI can automate replies, tickets, and customer conversations 24/7.";
      }

      const aiReply = {
        type: "ai",
        text: replyText,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setMessages((prev) => [...prev, aiReply]);
      setTyping(false);
    }, 3000);
  };

  if (page === "login") {
    return (
      <Login
        onLogin={() => setPage("dashboard")}
        onSignup={() => setPage("signup")}
      />
    );
  }

  if (page === "signup") {
    return (
      <Signup
        onSignup={() => setPage("dashboard")}
        onLogin={() => setPage("login")}
      />
    );
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>SupportAI</h2>

        <button className="new-chat" onClick={newChat}>
          + New Chat
        </button>

        <div className="chat-list">
          {["Customer Support", "AI Assistant", "Sales Automation"].map(
            (item) => (
              <button
                key={item}
                className={activeMenu === item ? "active-chat" : ""}
                onClick={() => setActiveMenu(item)}
              >
                {item}
              </button>
            )
          )}
        </div>
      </aside>

      <main className="chat-area">
        <div className="topbar">
          <div>
            <h1>AI SaaS Chat Platform</h1>
            <p className="online-status">
              <span className="dot"></span>
              AI Assistant Online
            </p>
          </div>

          <div className="profile" onClick={() => setShowProfile(!showProfile)}>
            <img src="https://i.pravatar.cc/100" alt="profile" />

            {showProfile && (
              <div className="profile-dropdown">
                <h4>Shivam</h4>
                <p>AI SaaS Developer</p>
                <span>Pro Plan</span>

                <button>Settings</button>
                <button onClick={logoutUser}>Logout</button>
              </div>
            )}
          </div>
        </div>

        <div className="messages">
          <div className="stats-section">
            <div className="stat-card">
              <h2>{stats ? `${stats.tickets}+` : "1.2K+"}</h2>
              <p>Tickets Resolved</p>
            </div>

            <div className="stat-card">
              <h2>{stats ? stats.satisfaction : "98%"}</h2>
              <p>Customer Satisfaction</p>
            </div>

            <div className="stat-card">
              <h2>{stats ? stats.automation : "24/7"}</h2>
              <p>AI Automation</p>
            </div>
          </div>

          {customers.length > 0 && (
            <div className="customers-box">
              <h3>Live Customers</h3>
              {customers.map((customer) => (
                <div key={customer.id} className="customer-card">
                  <strong>{customer.name}</strong>
                  <p>{customer.email}</p>
                </div>
              ))}
            </div>
          )}

          {messages.map((msg, index) => (
            <div key={index} className={`message ${msg.type}`}>
              <p>{msg.text}</p>
              <span className="time">{msg.time}</span>
            </div>
          ))}

          <div ref={messagesEndRef}></div>

          {typing && (
            <div className="message ai">
              <div className="typing-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          )}
        </div>

        <div className="input-area">
          <input
            type="text"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />

          <button onClick={sendMessage}>Send</button>
        </div>
      </main>
    </div>
  );
}

export default App;