import { useState } from "react";

function App() {
  const [conversation, setConversation] = useState([
    {
      sender: "Parent",
      text: "Baby breathing faster than usual.",
    },
    {
      sender: "Agent",
      text: "Please check the oxygen level and observe for blue lips or unusual weakness.",
    },
  ]);

  const [isStarted, setIsStarted] = useState(false);

  function startConversation() {
    setIsStarted(true);

    setConversation([
      {
        sender: "Parent",
        text: "My baby is breathing faster and looks more tired than usual.",
      },
      {
        sender: "Agent",
        text: "Based on the symptoms, please monitor the oxygen saturation and seek medical help if the condition worsens.",
      },
      {
        sender: "Parent",
        text: "The oxygen saturation is 93 percent.",
      },
      {
        sender: "Agent",
        text: "Oxygen saturation below normal range may require further medical evaluation. Please contact a healthcare provider or visit the nearest hospital.",
      },
    ]);
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f4f7fb",
        padding: "40px 20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        {/* HEADER */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "40px",
          }}
        >
          <h1
            style={{
              fontSize: "42px",
              color: "#2563eb",
              marginBottom: "10px",
              fontWeight: "700",
            }}
          >
            CARDYO AI Care Assistant
          </h1>

          <p
            style={{
              color: "#64748b",
              fontSize: "18px",
            }}
          >
            Telehealth platform for congenital heart disease monitoring
          </p>
        </div>

        {/* AI VOICE AGENT */}
        <div style={cardStyle}>
          <h2 style={titleStyle}>AI Voice Agent</h2>

          <p
            style={{
              color: "#64748b",
              marginTop: "10px",
              marginBottom: "24px",
              fontSize: "15px",
            }}
          >
            Start a conversation with the AI healthcare assistant to monitor
            your baby’s condition and receive guidance.
          </p>

          <button
            onClick={startConversation}
            style={{
              padding: "15px 34px",
              border: "none",
              borderRadius: "999px",
              background: isStarted ? "#16a34a" : "#2563eb",
              color: "white",
              fontSize: "16px",
              fontWeight: "600",
              cursor: "pointer",
              transition: "0.3s",
            }}
          >
            {isStarted ? "Conversation Started" : "Start Conversation"}
          </button>
        </div>

        {/* CONVERSATION */}
        <div
          style={{
            ...cardStyle,
            marginTop: "28px",
          }}
        >
          <h2 style={titleStyle}>Conversation</h2>

          <div style={{ marginTop: "24px" }}>
            {conversation.map((message, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  justifyContent:
                    message.sender === "Agent"
                      ? "flex-start"
                      : "flex-end",
                  marginBottom: "18px",
                }}
              >
                <div
                  style={{
                    maxWidth: "75%",
                    background:
                      message.sender === "Agent"
                        ? "#e0f2fe"
                        : "#2563eb",
                    color:
                      message.sender === "Agent"
                        ? "#0f172a"
                        : "white",
                    padding: "16px",
                    borderRadius: "18px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                  }}
                >
                  <div
                    style={{
                      fontSize: "13px",
                      fontWeight: "bold",
                      marginBottom: "8px",
                      opacity: 0.8,
                    }}
                  >
                    {message.sender}
                  </div>

                  <div
                    style={{
                      lineHeight: "1.6",
                      fontSize: "15px",
                    }}
                  >
                    {message.text}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const cardStyle = {
  background: "white",
  padding: "32px",
  borderRadius: "24px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
};

const titleStyle = {
  fontSize: "30px",
  margin: 0,
  color: "#0f172a",
};

export default App;