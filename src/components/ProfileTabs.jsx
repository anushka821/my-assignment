import { useState } from "react";

export default function ProfileTabs() {
  const [activeTab, setActiveTab] = useState("about");

  const renderContent = () => {
    switch (activeTab) {
      case "about":
        return (
          <p>
            Hello! I’m Dave, your sales rep here from Salesforce. I’ve been working at this awesome company for 3 years now.

I was born and raised in Albany, NY and have been living in Santa Carla for the past 10 years with my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9-10 AM. This is a...
          </p>
        );
      case "experience":
        return (
          <p>
            I was born and raised in Albany, NY. My wife and twin daughters, Emma
            and Ella, live in Santa Carla. I enjoy helping people grow businesses.
          </p>
        );
      case "recommended":
        return (
          <p>
            I recommend connecting with me to explore solutions for scaling your
            business. Let’s make something great together!
          </p>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-[#2b2b2b] p-6 rounded-2xl shadow-lg">
      <div className="flex gap-4 mb-4">
        <button
          onClick={() => setActiveTab("about")}
          className={`px-4 py-2 rounded-lg transition ${
            activeTab === "about" ? "bg-gray-700" : "hover:bg-gray-800"
          }`}
        >
          About Me
        </button>
        <button
          onClick={() => setActiveTab("experience")}
          className={`px-4 py-2 rounded-lg transition ${
            activeTab === "experience" ? "bg-gray-700" : "hover:bg-gray-800"
          }`}
        >
          Experiences
        </button>
        <button
          onClick={() => setActiveTab("recommended")}
          className={`px-4 py-2 rounded-lg transition ${
            activeTab === "recommended" ? "bg-gray-700" : "hover:bg-gray-800"
          }`}
        >
          Recommended
        </button>
      </div>
      <div className="text-sm text-gray-300 leading-relaxed">{renderContent()}</div>
    </div>
  );
}
