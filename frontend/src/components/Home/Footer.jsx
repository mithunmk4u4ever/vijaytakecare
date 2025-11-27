import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Sun, Moon, Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";

export default function Footer({ clinics = [] }) {
  const [darkMode, setDarkMode] = useState(false);
  const [email, setEmail] = useState("");

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  const handleSubscribe = () => {
    if (!email) {
      alert("Please enter a valid email.");
      return;
    }
    alert(`Subscribed successfully with ${email}`);
    setEmail("");
  };

  return (
    <footer className="mt-10 bg-gray-100 dark:bg-gray-900 dark:text-white transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* Logo & Theme Switch */}
        <div>
          <h2 className="text-2xl font-bold mb-3">🩺 Takkare Health</h2>
          <p className="text-gray-600 dark:text-gray-300">
            Your trusted place to connect with verified clinics & doctors.
          </p>

          <button
            onClick={toggleTheme}
            className="mt-4 flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-full"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:underline">Home</Link></li>
            <li><Link to="/about" className="hover:underline">About Us</Link></li>
            <li><Link to="/contact" className="hover:underline">Contact</Link></li>
            <li><Link to="/PatientLogin" className="hover:underline">Patient Login</Link></li>
            <li><Link to="/admin-login" className="hover:underline">Admin</Link></li>
          </ul>
        </div>

        {/* Clinic Quick Access */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Top Clinics</h3>
          <ul className="space-y-2">
            {clinics.slice(0, 5).map((clinic) => (
              <li key={clinic._id}>
                <Link
                  to={`/clinic/${clinic._id}`}
                  className="hover:underline text-blue-600 dark:text-blue-400"
                >
                  {clinic.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Stay Updated</h3>
          <p className="text-gray-600 dark:text-gray-300 mb-3">
            Subscribe for health tips & updates.
          </p>

          <div className="flex gap-2">
            <input
              type="email"
              className="border px-3 py-2 rounded w-full dark:bg-gray-700 dark:border-gray-600"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button
              onClick={handleSubscribe}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Go
            </button>
          </div>

          <div className="flex gap-4 mt-5 text-gray-600 dark:text-gray-300">
            <Facebook className="cursor-pointer hover:text-blue-500" />
            <Instagram className="cursor-pointer hover:text-pink-500" />
            <Linkedin className="cursor-pointer hover:text-blue-700" />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t dark:border-gray-700 py-4 text-center text-gray-600 dark:text-gray-300">
        <p>© {new Date().getFullYear()} Takkare Health. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
