import { Route, Routes } from "react-router";
import Home from "./pages/Home";
import MainLayout from "./layouts/mainlayout";
import Proyectos from "./pages/Proyectos";
import MoreProjects from "./components/Proyects/MoreProjects";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="/proyectos" element={<Proyectos/>}/>
        <Route path="/masproyectos" element={<MoreProjects />} />
      </Route>
    </Routes>
  );
}
