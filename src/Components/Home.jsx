import React, { useState } from "react";
import GoogleMapEmbed from "./GoogleMapEmbed";
import { IoMdSettings } from "react-icons/io";
import { CgProfile } from "react-icons/cg";
import { MdHome } from "react-icons/md";

const Home = () => {
  const [potassium, setPotassium] = useState(50);

  return (
    <div className="flex flex-col min-h-screen bg-[#f8fafc] text-black">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 bg-green-600 text-white shadow-md">
        <h1 className="text-xl sm:text-2xl font-bold">🌱 AgriWise</h1>
        <button className="flex items-center gap-2 px-3 py-1 rounded-xl bg-green-700 hover:bg-green-800 transition">
          <CgProfile size={20} />
          <span className="text-sm hidden sm:inline">Profile</span>
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center px-4 py-6">
        <div className="bg-white rounded-3xl w-full max-w-sm sm:max-w-md md:max-w-3xl lg:max-w-5xl p-4 sm:p-6 shadow-lg flex flex-col gap-6">
          {/* Controls */}
          <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
            <button className="rounded-xl px-4 py-2 bg-black text-white text-sm w-full sm:w-auto">
              Enter Soil Data
            </button>
            <select className="rounded-xl px-4 py-2 border border-green-600 text-green-600 text-sm w-full sm:w-auto">
              <option>Select Location</option>
              <option>Rajasthan</option>
              <option>Punjab</option>
              <option>Haryana</option>
              <option>Uttar Pradesh</option>
              <option>Madhya Pradesh</option>
              <option>Gujarat</option>
              <option>Maharashtra</option>
              <option>Andhra Pradesh</option>
              <option>Karnataka</option>
            </select>
          </div>

          {/* Soil Data Dropdowns */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <select className="w-full p-2 border rounded-xl text-sm">
              <option>pH</option>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <select className="w-full p-2 border rounded-xl text-sm">
              <option>Nitrogen</option>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <div>
              <select className="w-full p-2 border rounded-xl text-sm">
                <option>Potassium</option>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
          </div>

          {/* Recommendations */}
          <div>
            <h2 className="text-lg font-semibold mb-3">Recommendations</h2>
            <div className="rounded-2xl overflow-hidden shadow border">
              <div className="relative h-64 sm:h-72 md:h-96">
                <GoogleMapEmbed />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Navigation */}
      <footer className="bg-white shadow-inner border-t">
        {/* Mobile Bottom Nav */}
        <div className="flex justify-around py-3 sm:hidden text-gray-600">
          <div className="flex flex-col items-center">
            <MdHome className="text-lg" />
            <span className="text-xs">Home</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-lg">⭐</span>
            <span className="text-xs">Recommendations</span>
          </div>
          <div className="flex flex-col items-center">
            <IoMdSettings className="text-lg" />
            <span className="text-xs">Settings</span>
          </div>
        </div>

        {/* Desktop Footer */}
        <div className="min-lg:hidden hidden sm:flex justify-center gap-10 py-4 text-gray-600 text-sm">
          <button className="hover:text-green-600 flex items-center gap-1">
            <MdHome /> Home
          </button>
          <button className="hover:text-green-600 flex items-center gap-1">
            ⭐ Recommendations
          </button>
          <button className="hover:text-green-600 flex items-center gap-1">
            <IoMdSettings /> Settings
          </button>
        </div>
      </footer>
    </div>
  );
};

export default Home;
