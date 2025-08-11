import { React, useEffect, useState } from "react";

export default function RandomFile() {
  const [getQuote, setQuote] = useState([]);
  const [randomQuote, setRandomQuote] = useState({});

  useEffect(() => {
    fetch("https://dummyjson.com/quotes")
      .then((res) => res.json())
      .then((data) => {
        setQuote(data.quotes);
      });
  }, []);

  const getRandomQuote = (gQuotes) => {
    const random = Math.floor(Math.random() * gQuotes.length);
    setRandomQuote(gQuotes[random]);
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100 p-5">
      <h1 className="text-3xl font-bold text-gray-800 mb-5">Quote Generator</h1>
      
      <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md text-center">
        <p className="text-xl font-semibold text-gray-700 mb-4">
          {randomQuote?.quote || "Click the button to generate a quote!"}
        </p>
        <p className="text-gray-500 italic">- {randomQuote?.author || "Unknown"}</p>

        <button 
          className="mt-6 bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-6 rounded transition"
          onClick={() => getRandomQuote(getQuote)}
        >
          Generate
        </button>
      </div>
    </div>
  );
}
