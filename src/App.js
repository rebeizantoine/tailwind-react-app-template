import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import MyComponent from "./components/MyComponent";
import OtherComponent from "./components/OtherComponent";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      {" "}
      {/* <----- FULL PAGE BG */}
      <BrowserRouter>
        <nav className="p-4 bg-gray-900 text-white flex gap-4">
          <Link to="/">Home</Link>
          <Link to="/other">Other</Link>
        </nav>

        <Routes>
          <Route path="/" element={<MyComponent />} />
          <Route path="/other" element={<OtherComponent />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
