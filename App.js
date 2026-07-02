import ThemeProvider from "./context/ThemeContext";
import AppNavigator from "./navigation/AppNavigator";
import GameProvider from "./context/GameContext";
import LanguageProvider from "./context/LanguageContext";

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <GameProvider>
          <AppNavigator />
        </GameProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}