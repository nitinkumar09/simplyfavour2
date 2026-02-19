import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import WhySimplyFavour from "./pages/WhySimplyFavour";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/why-simply-favour" element={<WhySimplyFavour />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
