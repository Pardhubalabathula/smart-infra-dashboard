import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Line } from "react-chartjs-2";
import "tailwindcss/tailwind.css";

function Dashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => [
        ...prev.slice(-9),
        { time: new Date().toLocaleTimeString(), value: Math.random() * 100 }
      ]);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const chartData = {
    labels: data.map((d) => d.time),
    datasets: [
      {
        label: "Structural Health Index",
        data: data.map((d) => d.value),
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59,130,246,0.3)",
        fill: true,
        tension: 0.3,
      }
    ]
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Smart Infrastructure Dashboard</h1>
      <div className="bg-white p-4 rounded-2xl shadow-md">
        <Line data={chartData} />
      </div>
      <p className="mt-4 text-gray-600">Live monitoring of structural health metrics.</p>
    </div>
  );
}

function About() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">About</h1>
      <p className="text-gray-700 leading-relaxed">This project demonstrates how infrastructure health data can be visualized in real time using React, Chart.js, and TailwindCSS. It simulates real-world monitoring dashboards used in civil engineering applications.</p>
    </div>
  );
}

function Contact() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Contact</h1>
      <p className="text-gray-700 leading-relaxed">For inquiries or collaborations, reach out at: <span className="font-semibold">your.email@example.com</span></p>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 text-center p-4 mt-10">
      <p>© {new Date().getFullYear()} Smart Infrastructure Dashboard. All rights reserved.</p>
    </footer>
  );
}

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <nav className="bg-blue-600 p-4 text-white flex space-x-6 justify-center text-lg font-medium shadow-md">
          <Link to="/" className="hover:text-yellow-300">Dashboard</Link>
          <Link to="/about" className="hover:text-yellow-300">About</Link>
          <Link to="/contact" className="hover:text-yellow-300">Contact</Link>
        </nav>
        <main className="flex-grow bg-gray-100">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
