import { HomePage } from "@/pages/public/home-page";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route
          path="/about"
          element={<div className="text-7xl">About Page</div>}
        />

        <Route
          path="/about/me"
          element={<div className="text-7xl">About Me Page</div>}
        />
        <Route path="/about/me/details" element={<div className="text-7xl">About Me Details Page</div>} />
        <Route path="/our-stores" element={<div className="text-7xl">Our Stores Page</div>} />
        <Route path="/new-arrivals" element={<h1>New Arrivals</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
