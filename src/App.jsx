import { Navigate, Route, Routes, useSearchParams } from "react-router-dom";
import PracticePage from "./pages/PracticePage";
import HistoryPage from "./pages/HistoryPage";
import HistoryScenePage from "./pages/HistoryScenePage";
import HistoryRoundPage from "./pages/HistoryRoundPage";
import QuestionBankPage from "./pages/QuestionBankPage";
import RewardsPage from "./pages/RewardsPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeRoute />} />
      <Route path="/history" element={<HistoryPage />} />
      <Route path="/history/:sceneId" element={<HistoryScenePage />} />
      <Route path="/history/:sceneId/rounds/:roundId" element={<HistoryRoundPage />} />
      <Route path="/library" element={<QuestionBankPage />} />
      <Route path="/rewards" element={<RewardsPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

function HomeRoute() {
  const [searchParams] = useSearchParams();
  return searchParams.get("view") === "history"
    ? <Navigate to="/history" replace />
    : <PracticePage />;
}
