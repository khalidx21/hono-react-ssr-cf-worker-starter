import { Routes, Route, Link } from "react-router";
import Home from "./pages/Home";
import About from "./pages/About";

const App = () => {
    return (
        <>
            <header>
                <nav>
                    <Link to="/">Home</Link>
                    <Link to="/about">About</Link>
                </nav>
                <h1></h1>
            </header>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
            </Routes>
            <footer>The footer of the page</footer>
        </>
    );
};

export default App;
