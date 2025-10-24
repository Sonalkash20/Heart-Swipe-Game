import { useState } from "react";
import { TapToStartScreen } from "./components/TapToStartScreen";
import { LoadingScreen } from "./components/LoadingScreen";
import { LoginScreen } from "./components/LoginScreen";
import { RegisterScreen } from "./components/RegisterScreen";
import { MenuScreen } from "./components/MenuScreen";
import { HowToPlayScreen } from "./components/HowToPlayScreen";
import { LevelsScreen } from "./components/LevelsScreen";
import { CardFlipGame } from "./components/CardFlipGame";
import { MathGame } from "./components/MathGame";
import { LeaderboardScreen } from "./components/LeaderboardScreen";
import { CreditsScreen } from "./components/CreditsScreen";
import { IPhoneFrame } from "./components/IPhoneFrame";
import { FloatingHearts } from "./components/FloatingHearts";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState("tapToStart");
  const [currentLevel, setCurrentLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);

  return (
    <div className="min-h-screen bg-sky-200 flex items-center justify-center p-4">
      <IPhoneFrame>
        <FloatingHearts />

        {currentScreen === "tapToStart" && (
          <TapToStartScreen onStart={() => setCurrentScreen("loading")} />
        )}

        {currentScreen === "loading" && (
          <LoadingScreen onLoadComplete={() => setCurrentScreen("login")} />
        )}

        {currentScreen === "login" && (
          <LoginScreen
            onLogin={() => setCurrentScreen("menu")}
            onNavigateToRegister={() => setCurrentScreen("register")}
          />
        )}

        {currentScreen === "register" && (
          <RegisterScreen
            onRegister={() => setCurrentScreen("menu")}
            onNavigateToLogin={() => setCurrentScreen("login")}
          />
        )}

        {currentScreen === "menu" && (
          <MenuScreen
            onPlay={() => setCurrentScreen("levels")}
            onHowToPlay={() => setCurrentScreen("howToPlay")}
            onLeaderboard={() => setCurrentScreen("leaderboard")}
            onCredits={() => setCurrentScreen("credits")}
          />
        )}

        {currentScreen === "howToPlay" && (
          <HowToPlayScreen onBack={() => setCurrentScreen("menu")} />
        )}

        {currentScreen === "levels" && (
          <LevelsScreen
            onSelectLevel={(level) => {
              setCurrentLevel(level);
              setScore(0);
              setCurrentScreen("game");
            }}
            onBack={() => setCurrentScreen("menu")}
          />
        )}

        {currentScreen === "game" && (
          <CardFlipGame
            level={currentLevel}
            onMatchComplete={(newScore, newTimeLeft) => {
              setScore(newScore);
              setTimeLeft(newTimeLeft);
              setCurrentScreen("math");
            }}
            onQuit={() => setCurrentScreen("levels")}
            onNextLevel={() => {
              if (currentLevel < 3) {
                setCurrentLevel(currentLevel + 1);
                setCurrentScreen("game");
              }
            }}
            currentScore={score}
          />
        )}

        {currentScreen === "math" && (
          <MathGame
            onComplete={(newScore) => {
              setScore(newScore);
              setCurrentScreen("menu");
            }}
            onQuit={() => setCurrentScreen("menu")}
            currentScore={score}
            timeLeft={timeLeft}
          />
        )}

        {currentScreen === "leaderboard" && (
          <LeaderboardScreen onBack={() => setCurrentScreen("menu")} />
        )}

        {currentScreen === "credits" && (
          <CreditsScreen onBack={() => setCurrentScreen("menu")} />
        )}
      </IPhoneFrame>
    </div>
  );
}
