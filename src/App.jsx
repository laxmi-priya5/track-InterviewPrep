import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import SubjectTopics from "./pages/SubjectTopics";
import AppLayout from "./layout/AppLayout";

function App() {
  return (
    <BrowserRouter>
      <AppLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/subject/:name" element={<SubjectTopics />} />
        </Routes>
      </AppLayout>
    </BrowserRouter>
  );
}

export default App;
