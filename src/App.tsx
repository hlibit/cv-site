import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import AppLayout from "./pages/AppLayout";
import useDrawer from "./context/useDrawer";
import HomePage from "./pages/HomePage";
import ResumePage from "./pages/CVPage";
import ContactPage from "./pages/ContactPage";
import ProjectsPage from "./pages/ProjectsPage";

const App = () => {
  return (
    <useDrawer.Provider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Navigate replace to="home" />} />
            <Route path="home" element={<HomePage />} />
            <Route path="resume" element={<ResumePage />} />
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="contacts" element={<ContactPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </useDrawer.Provider>
  );
};

export default App;
