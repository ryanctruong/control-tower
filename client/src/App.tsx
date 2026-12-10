import Navbar from "./components/Navbar/Navbar";

const App = () => {
    return (
        <>
            <Navbar />
            <div className="min-h-screen flex justify-center items-center">
                <p className="text-red-500">Hello World</p>
            </div>
        </>
    )
}

export default App;