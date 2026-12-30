import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router";
import axios from "axios";

function Home() {
  const [status, setStatus] = useState("checking...");

  useEffect(() => {
    axios
      .get("/api/health")
      .then((res) => setStatus(res.data.status))
      .catch(() => setStatus("not connected"));
  }, []);

  return (
    <main className="p-8 text-center">
      <h1 className="text-3xl font-bold text-brand-dark">
        Welcome to DIGIaccessories
      </h1>
      <p className="mt-4">Server status: {status}</p>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <nav className="bg-brand p-4">
        <Link to="/" className="text-xl font-bold text-white">
          DIGIaccessories
        </Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="*"
          element={<p className="p-8 text-center">Page not found</p>}
        />
      </Routes>
    </BrowserRouter>
  );
}
