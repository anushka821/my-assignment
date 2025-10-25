import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";

export default function Gallery() {
  const [images, setImages] = useState([
    "https://picsum.photos/200/120?1",
    "https://picsum.photos/200/120?2",
    "https://picsum.photos/200/120?3",
  ]);

  const addImage = () => {
    const newUrl = `https://picsum.photos/200/120?random=${Math.random()}`;
    setImages([...images, newUrl]);
  };

  return (
    <div className="bg-[#2b2b2b] p-6 rounded-2xl shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Gallery</h2>
        <button
          onClick={addImage}
          className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 px-3 py-1.5 rounded-lg text-sm"
        >
          <Plus size={16} /> Add Image
        </button>
      </div>

      <div className="flex justify-between items-center gap-2">
        <button className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg">
          <ChevronLeft size={20} />
        </button>

        <div className="grid grid-cols-3 gap-2 flex-1">
          {images.slice(-3).map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`Gallery ${i}`}
              className="rounded-lg w-full h-24 object-cover"
            />
          ))}
        </div>

        <button className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg">
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
