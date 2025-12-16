import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./components/Landing";
import Register from "./components/Register";
import User from "./components/User";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<User />} />
        <Route path="/landing" element={<Landing />} />
        <Route path="/land" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
