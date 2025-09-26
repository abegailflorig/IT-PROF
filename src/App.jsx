import React, { useState } from "react";
import { askAi } from "./lib/ai";

export default function App() {
  const [prompts, setPrompts] = useState([]);
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    setInput(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    setIsLoading(true);
    setPrompts((prev) => [...prev, input]);

    const aiResponse = await askAi(input);
    setResponse(aiResponse);

    setInput("");
    setIsLoading(false);
  };

  return (
    <div className="flex justify-center items-start pt-5 min-h-screen bg-gray-100">
      <div className="flex flex-col items-center space-y-4 bg-[#8D5F8C] rounded-lg p-6 shadow-lg w-[500px]">
        <input
          value={input}
          onChange={handleInputChange}
          className="bg-[#DDC3C3] px-4 py-2 rounded w-full"
          placeholder="Type your prompt..."
        />
        <button
          onClick={handleSubmit}
          className="bg-[#6B3F69] hover:bg-[#A376A2] text-white px-4 py-1 rounded w-full"
        >
          {isLoading ? "Generating..." : "Submit"}
        </button>

        <div className="mt-6 text-center space-y-2 w-full">
          {prompts.map((p, i) => (
            <div key={i} className="bg-[#DDC3C3] border rounded p-2 text-left">
              <strong>Prompt {i + 1}:</strong> {p}
            </div>
          ))}
        </div>

        <div className="mt-6 text-center bg-[#DDC3C3] border-2 rounded w-full max-h-80 p-4 overflow-y-auto">
          {response}
        </div>
      </div>
    </div>
  );
}
