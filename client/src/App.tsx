import { Route, Routes } from "react-router";
import Navbar from "./components/Navbar/Navbar";
import Overview from "./pages/Overview/Overview";
import Project from "./pages/Projects/Project";
import Cloud from "./pages/Cloud/Cloud";

const App = () => {
    return (
        <>
            <Navbar />
            <div className="flex flex-1 flex-col gap-8 px-4 pt-4 items-center overflow-clip">
                <Routes>
                    <Route path="/" element={<Overview />} />
                    <Route path="/projects" element={<Project />} />
                    <Route path="/gcp-costs" element={<Cloud />} />
                    <Route path="*" element={<p>Page not found</p>} />
                </Routes>
            </div>
        </>
    )
}

export default App;