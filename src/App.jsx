import React, { useState } from "react";

const tabs = ["About Me", "Experiences", "Recommended"];

const App = () => {
  const [active, setActive] = useState("About Me");

  const content = {
    "About Me": `Hello! I’m Dave, your sales rep here from Salesforce. I’ve been working at this awesome
    company for 3 years now. I was born and raised in Albany, NY and have been living in
    Santa Carla for the past 10 years with my wife Tiffany and my 4-year-old twin daughters
    — Emma and Ella. Both of them are just starting school, so my calendar is usually
    blocked between 9–10 AM.`,
    "Experiences": `Over the past 3 years, I’ve helped dozens of clients streamline their CRM solutions and
    improve customer engagement. I specialize in enterprise-level integrations and automation
    strategies for sales and marketing workflows.`,
    "Recommended": `I highly recommend focusing on customer data analytics and AI-driven insights. These tools
    empower businesses to make faster, smarter, and more customer-centric decisions.`,
  };

  return (
    <div className="min-h-screen flex bg-darkbg text-white">
      {/* Left Section */}
      <div className="w-1/2 border-r border-gray-800 flex items-center justify-center">
        <p className="text-gray-500 italic">Left panel (for layout balance)</p>
      </div>

      {/* Right Section */}
      <div className="w-1/2 flex flex-col p-10 space-y-8">

        {/* Outer grey background box for About section */}
        <div className="bg-[#1a1f27] rounded-2xl p-[2px] shadow-subtle">
          <div className="bg-card rounded-2xl shadow-inner p-6 transition-all duration-300">
            <div className="flex space-x-4 mb-4">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActive(tab)}
                  className={`px-4 py-2 rounded-lg font-medium ${
                    active === tab
                      ? "bg-tabActive shadow-lg"
                      : "bg-tabInactive text-gray-300 hover:bg-gray-700"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <p className="text-gray-300 leading-relaxed">{content[active]}</p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-b border-gray-700"></div>

        {/* Outer grey background box for Gallery */}
        <div className="bg-[#1a1f27] rounded-2xl p-[2px] shadow-subtle">
          <div className="bg-card rounded-2xl shadow-inner p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Gallery</h2>
              <button className="bg-tabInactive hover:bg-gray-700 px-3 py-1 rounded-lg shadow-subtle">
                + Add Image
              </button>
            </div>

            <div className="flex items-center justify-between space-x-3">
              <button className="bg-tabInactive hover:bg-gray-700 px-3 py-1 rounded-lg">&lt;</button>
              <div className="grid grid-cols-3 gap-4 flex-1">
                {[
                  "https://images.unsplash.com/photo-1532581140115-3e355d1ed1de?w=300",
                  "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=300",
                  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=300",
                ].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt={`Gallery ${i + 1}`}
                    className="rounded-xl object-cover w-full h-28 hover:scale-105 hover:shadow-lg transition-transform duration-300"
                  />
                ))}
              </div>
              <button className="bg-tabInactive hover:bg-gray-700 px-3 py-1 rounded-lg">&gt;</button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-b border-gray-700"></div>
      </div>
    </div>
  );
};

export default App;
