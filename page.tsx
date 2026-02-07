"use client";

import React, { useState } from "react";

export default function ValentineProposal() {
  const [accepted, setAccepted] = useState(false);
  const [noCount, setNoCount] = useState(0);
  const [noPosition, setNoPosition] = useState({ x: 60, y: 75 });
  const [hearts, setHearts] = useState<
    Array<{
      id: number;
      x: number;
      y: number;
      delay: number;
      drift: number;
      rotation: number;
    }>
  >([]);
  const [showCelebration, setShowCelebration] = useState(false);

  const noTexts = [
    "No",
    "Shotti?? 🥺",
    "Really? Boobieee..!",
    "Don't do this 😭",
    "Kede debo kintu...",
    "Puchuu :( 💔",
    "Yes e tep sala!!",
    "Korishna eromm 🙏",
    "Koshto pabo kintuu",
    "KHAWABONA KINTUU!",
    "Haa bole dee naa! 💘",
  ];

  const moveNoButton = () => {
    const newX = 15 + Math.random() * 70;
    const newY = 60 + Math.random() * 25;
    setNoPosition({ x: newX, y: newY });
    setNoCount((prev) => Math.min(prev + 1, noTexts.length - 1));
  };

  const handleYes = () => {
    setAccepted(true);
    setShowCelebration(true);

    const newHearts = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: 50 + (Math.random() - 0.5) * 40,
      y: 50,
      delay: Math.random() * 0.5,
      drift: (Math.random() - 0.5) * 50,
      rotation: Math.random() * 360,
    }));
    setHearts(newHearts);
  };

  const yesScale = 1 + noCount * 0.15;

  if (accepted) {
    return (
      <div className="valentine-container celebration">
        <div className="background">
          <div className="gradient-orb orb-1"></div>
          <div className="gradient-orb orb-2"></div>
          <div className="gradient-orb orb-3"></div>
        </div>

        {showCelebration &&
          hearts.map((heart) => (
            <div
              key={heart.id}
              className="celebration-heart"
              style={
                {
                  left: `${heart.x}%`,
                  animationDelay: `${heart.delay}s`,
                  ["--drift" as any]: `${heart.drift}px`,
                  ["--rotation" as any]: `${heart.rotation}deg`,
                } as React.CSSProperties
              }
            >
              ❤️
            </div>
          ))}

        <div className="success-card">
          <div className="sparkle-container">
            <span className="sparkle">✨</span>
            <span className="sparkle">✨</span>
            <span className="sparkle">✨</span>
          </div>

          <h1 className="success-title">YAY!!! 💘</h1>

          <p className="success-message">
            Thank you, My Boobietine !
            <br />
            I love you a lot puchuu! 💞
          </p>

          <div className="success-image">
            <img
              src="/c.jpg"
              alt="Our moment"
              className="success-img"
              onError={(e) => {
                // If image path is wrong, show nothing broken-looking
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
          </div>

          <p className="valentine-date">Happy Valentine&apos;s Day ✨</p>
        </div>

        <style jsx>{`
          .valentine-container {
            position: fixed;
            inset: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            font-family: "Georgia", "Times New Roman", serif;
          }

          .celebration {
            background: linear-gradient(
              135deg,
              #ffd1dc 0%,
              #ffb6c8 50%,
              #ffa0b4 100%
            );
          }

          .background {
            position: absolute;
            inset: 0;
            overflow: hidden;
            opacity: 0.4;
          }

          .gradient-orb {
            position: absolute;
            border-radius: 50%;
            filter: blur(80px);
            animation: float 8s ease-in-out infinite;
          }

          .orb-1 {
            width: 400px;
            height: 400px;
            background: radial-gradient(circle, #ff6b9d, transparent);
            top: -100px;
            left: -100px;
          }

          .orb-2 {
            width: 500px;
            height: 500px;
            background: radial-gradient(circle, #ffb3d9, transparent);
            bottom: -150px;
            right: -150px;
            animation-delay: -4s;
          }

          .orb-3 {
            width: 300px;
            height: 300px;
            background: radial-gradient(circle, #ffd4e5, transparent);
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            animation-delay: -2s;
          }

          @keyframes float {
            0%,
            100% {
              transform: translate(0, 0) scale(1);
            }
            33% {
              transform: translate(30px, -30px) scale(1.1);
            }
            66% {
              transform: translate(-20px, 20px) scale(0.9);
            }
          }

          .celebration-heart {
            position: absolute;
            font-size: 2rem;
            animation: heartFloat 3s ease-out forwards;
            pointer-events: none;
            z-index: 100;
          }

          @keyframes heartFloat {
            0% {
              transform: translateY(0) translateX(0) rotate(0deg);
              opacity: 1;
            }
            100% {
              transform: translateY(-100vh) translateX(var(--drift))
                rotate(var(--rotation));
              opacity: 0;
            }
          }

          .success-card {
            position: relative;
            z-index: 10;
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(20px);
            border-radius: 32px;
            padding: 3rem 2.5rem;
            max-width: 520px;
            width: 90%;
            box-shadow: 0 20px 60px rgba(255, 105, 180, 0.3),
              0 0 0 1px rgba(255, 255, 255, 0.5);
            animation: cardEnter 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
            text-align: center;
          }

          @keyframes cardEnter {
            from {
              opacity: 0;
              transform: scale(0.8) translateY(40px);
            }
            to {
              opacity: 1;
              transform: scale(1) translateY(0);
            }
          }

          .sparkle-container {
            display: flex;
            justify-content: center;
            gap: 1rem;
            margin-bottom: 1rem;
          }

          .sparkle {
            font-size: 1.5rem;
            animation: sparkle 1.5s ease-in-out infinite;
            display: inline-block;
          }

          .sparkle:nth-child(2) {
            animation-delay: 0.3s;
          }
          .sparkle:nth-child(3) {
            animation-delay: 0.6s;
          }

          @keyframes sparkle {
            0%,
            100% {
              transform: scale(1) rotate(0deg);
              opacity: 1;
            }
            50% {
              transform: scale(1.3) rotate(180deg);
              opacity: 0.7;
            }
          }

          .success-title {
            font-size: 3.5rem;
            font-weight: 700;
            background: linear-gradient(135deg, #ff1744, #ff6b9d, #ff1744);
            background-size: 200% 200%;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            margin: 0 0 1rem 0;
            animation: gradientShift 3s ease infinite, pulse 1s ease-in-out infinite;
          }

          @keyframes gradientShift {
            0%,
            100% {
              background-position: 0% 50%;
            }
            50% {
              background-position: 100% 50%;
            }
          }

          @keyframes pulse {
            0%,
            100% {
              transform: scale(1);
            }
            50% {
              transform: scale(1.05);
            }
          }

          .success-message {
            font-size: 1.25rem;
            color: #d81b60;
            line-height: 1.6;
            margin: 0 0 1.5rem 0;
            font-weight: 500;
          }

          .success-image {
            margin: 1.5rem 0 0.5rem 0;
          }

          .success-img {
            width: 100%;
            max-height: 340px;
            object-fit: cover;
            border-radius: 20px;
            display: block;
            box-shadow: 0 15px 40px rgba(255, 23, 68, 0.2);
          }

          .valentine-date {
            font-size: 0.95rem;
            color: #ad1457;
            opacity: 0.85;
            margin-top: 1.5rem;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="valentine-container">
      <div className="background">
        <div className="heart-float heart-1">💕</div>
        <div className="heart-float heart-2">💖</div>
        <div className="heart-float heart-3">💗</div>
        <div className="heart-float heart-4">💓</div>
        <div className="heart-float heart-5">💘</div>
      </div>

      <div className="card">
        <div className="card-glow"></div>

        <h1 className="title">Hey Boobiee💖</h1>

        <p className="question">Will you be my Valentine?</p>

        <div className="photo-container">
          <div className="photo-frame">
            <div className="photo-box">
              <img
                src="/p.jpg"
                alt="Our photo"
                className="photo-img"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
          </div>
        </div>

        <div className="button-container">
          <button
            className="yes-button"
            onClick={handleYes}
            style={{ transform: `scale(${yesScale})` }}
          >
            <span className="button-icon">❤️</span>
            YES
          </button>
        </div>

        <p className="hint">Tip: pressing NO may have... consequences 😌</p>
      </div>

      <button
        className="no-button"
        onClick={moveNoButton}
        style={{
          left: `${noPosition.x}%`,
          top: `${noPosition.y}%`,
          transform:
            noCount >= 6 ? `rotate(${Math.sin(noCount) * 5}deg)` : "rotate(0deg)",
        }}
      >
        <span className={noCount >= 7 ? "rainbow-text" : "no-text"}>
          {noTexts[noCount]}
        </span>
      </button>

      <style jsx>{`
        .valentine-container {
          position: fixed;
          inset: 0;
          background: linear-gradient(135deg, #ffe4ec 0%, #fff9e6 50%, #ffe4ec 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          font-family: "Georgia", "Times New Roman", serif;
        }

        .background {
          position: absolute;
          inset: 0;
          overflow: hidden;
        }

        .heart-float {
          position: absolute;
          font-size: 2rem;
          opacity: 0.15;
          animation: floatAround 20s infinite ease-in-out;
        }

        .heart-1 {
          top: 10%;
          left: 10%;
          animation-delay: 0s;
        }
        .heart-2 {
          top: 20%;
          right: 15%;
          animation-delay: -4s;
        }
        .heart-3 {
          bottom: 15%;
          left: 20%;
          animation-delay: -8s;
        }
        .heart-4 {
          top: 60%;
          right: 10%;
          animation-delay: -12s;
        }
        .heart-5 {
          bottom: 30%;
          left: 70%;
          animation-delay: -16s;
        }

        @keyframes floatAround {
          0%,
          100% {
            transform: translate(0, 0) rotate(0deg);
          }
          25% {
            transform: translate(20px, -20px) rotate(5deg);
          }
          50% {
            transform: translate(-15px, -30px) rotate(-5deg);
          }
          75% {
            transform: translate(15px, -15px) rotate(3deg);
          }
        }

        .card {
          position: relative;
          z-index: 10;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(10px);
          border-radius: 28px;
          padding: 2.5rem 2rem 2rem 2rem;
          max-width: 450px;
          width: 90%;
          box-shadow: 0 20px 60px rgba(255, 77, 141, 0.2),
            0 0 0 1px rgba(255, 255, 255, 0.8);
          animation: cardFloat 3s ease-in-out infinite;
        }

        @keyframes cardFloat {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .card-glow {
          position: absolute;
          inset: -2px;
          background: linear-gradient(135deg, #ff4d8d, #ff6b9d, #ffb3d9);
          border-radius: 28px;
          z-index: -1;
          opacity: 0;
          animation: glowPulse 3s ease-in-out infinite;
        }

        @keyframes glowPulse {
          0%,
          100% {
            opacity: 0;
          }
          50% {
            opacity: 0.3;
          }
        }

        .title {
          font-family: "Brush Script MT", cursive;
          font-size: 2.5rem;
          font-weight: 700;
          background: linear-gradient(135deg, #ff1744, #ff6b9d);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          text-align: center;
          margin: 0 0 0.5rem 0;
        }

        .question {
          font-size: 1.3rem;
          text-align: center;
          color: #333;
          margin: 0 0 1.5rem 0;
          font-weight: 500;
        }

        .photo-container {
          margin: 1.5rem 0;
        }

        .photo-frame {
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }

        /* This guarantees the image area has real height */
        .photo-box {
          aspect-ratio: 16/10;
          width: 100%;
          overflow: hidden;
          border-radius: 16px;
          background: linear-gradient(135deg, #fff0f5 0%, #ffe4ec 100%);
          border: 3px dashed #ffb3d9;
          display: flex;
        }

        .photo-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .button-container {
          display: flex;
          justify-content: center;
          margin: 1.5rem 0 0.5rem 0;
        }

        .yes-button {
          background: linear-gradient(135deg, #ff1744, #ff6b9d);
          color: white;
          border: none;
          padding: 1rem 2.5rem;
          font-size: 1.1rem;
          font-weight: 700;
          border-radius: 16px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          box-shadow: 0 10px 25px rgba(255, 23, 68, 0.3);
          letter-spacing: 0.5px;
        }

        .yes-button:hover {
          box-shadow: 0 15px 35px rgba(255, 23, 68, 0.4);
          transform: translateY(-2px);
        }

        .yes-button:active {
          transform: translateY(0);
        }

        .button-icon {
          font-size: 1.3rem;
        }

        .no-button {
          position: absolute;
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(5px);
          border: 2px solid rgba(0, 0, 0, 0.25);
          padding: 0.8rem 1.5rem;
          font-size: 1rem;
          font-weight: 700;
          border-radius: 16px;
          cursor: pointer;
          transition: all 0.3s ease;
          z-index: 20;
          transform: translate(-50%, -50%);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
        }

        .no-button:hover {
          background: rgba(255, 255, 255, 0.95);
          border-color: rgba(0, 0, 0, 0.35);
        }

        /* DEFAULT: NO text is BLACK */
        .no-text {
          color: #111 !important;
          -webkit-text-fill-color: #111 !important;
          opacity: 1 !important;
        }

        /* Rainbow mode (kept), but still ensures visibility */
        .rainbow-text {
          background: linear-gradient(135deg, #ff4d8d, #ffc857, #4dd6ff, #8b5cf6);
          background-size: 200% 200%;
          -webkit-background-clip: text;
          background-clip: text;

          /* The important part: keep text readable */
          -webkit-text-fill-color: transparent;

          animation: rainbowShift 2s ease infinite;
          font-weight: 800;
        }

        @keyframes rainbowShift {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        .hint {
          text-align: center;
          font-size: 0.85rem;
          color: rgba(0, 0, 0, 0.5);
          margin: 0.5rem 0 0 0;
          font-style: italic;
        }

        @media (max-width: 600px) {
          .card {
            padding: 2rem 1.5rem;
          }

          .title {
            font-size: 2rem;
          }

          .question {
            font-size: 1.1rem;
          }

          .yes-button {
            padding: 0.9rem 2rem;
            font-size: 1rem;
          }

          .no-button {
            padding: 0.7rem 1.2rem;
            font-size: 0.9rem;
          }
        }
      `}</style>
    </div>
  );
}
