import { Route, Routes } from "react-router";
import Navbar from "./components/Navbar/Navbar";
import Overview from "./pages/Overview/Overview";
import Project from "./pages/Projects/Project";
import Cloud from "./pages/Cloud/Cloud";
import { OverviewProvider } from "./pages/Overview/context/OverviewProvider";

const App = () => {
    return (
        <div className="flex min-h-screen flex-col md:flex-row">
            <Navbar />
            <OverviewProvider>
                <main className="flex min-w-0 flex-1 flex-col items-center gap-8 overflow-clip px-4 pt-4">
                    <Routes>
                        <Route path="/" element={<Overview />} />
                        <Route path="/projects" element={<Project />} />
                        <Route path="/gcp-costs" element={<Cloud />} />
                        <Route path="*" element={<p>Page not found</p>} />
                    </Routes>
                </main>
            </OverviewProvider>
        </div>
    )
}

export default App;