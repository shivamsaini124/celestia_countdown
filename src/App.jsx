import { useEffect, useState } from "react";
import backkkkBg from "./assets/backkkk.png";
// import Camood from "./assets/Camood.otf"; 
import cinzel from "./assets/CinzelDecorative-Regular.ttf";

function App() {
  // 🎯 Target IST date/time
  const targetDateIST = new Date("2025-09-28T16:00:00+05:30").getTime();

  const [timeLeft, setTimeLeft] = useState(
    Math.max(Math.floor((targetDateIST - Date.now()) / 1000), 0)
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(Math.max(Math.floor((targetDateIST - Date.now()) / 1000), 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [targetDateIST]);

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, "0")}:${mins
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div
      style={{
        backgroundImage: `url(${backkkkBg})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        height: "100vh",
        width: "100vw",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
        fontFamily: "Arial, sans-serif",
        margin: 0,
      }}
    >
    <style>
        {`
          @font-face {
            font-family: 'Camood';
            src: url(${cinzel}) format('truetype');
            font-weight: normal;
            font-style: normal;
          }
        `}
      </style>
    
      {/* Logo + Countdown Wrapper */}
      <div
        style={{
          className: "abc",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          // gap: "120px", // 👈 controls spacing between logo & countdown
        }}
      >
        {/* Countdown Timer */}
        <div
          style={{
            fontSize: "12rem",
            fontWeight: "bold",
            fontFamily: "cinzel",
            textShadow: "2px 2px 12px rgba(0,0,0,0.9)", // stronger glow
            padding: "350px 200px 1px 200px",

          }}
        >
          {timeLeft > 0 ? formatTime(timeLeft) : "Time's up!"}
        </div>
      </div>
    </div>
  );
}

export default App;
