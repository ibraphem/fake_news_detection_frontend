import { useState, useEffect } from 'react';
import { LuSunMoon } from "react-icons/lu";
import { FaRegMoon } from "react-icons/fa";
import axios from 'axios';
import { errorToast, successToast } from './NotificationToast';

const App = () => {
    const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Toggle dark mode
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
  }, [isDarkMode]);

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) {
      errorToast('Please enter some text to analyze.');
      return;
    }

    setIsLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/predict', { text });
      setResult(response.data);
      if(response.data.status){
        successToast(response?.data?.message)
      }else{
        errorToast(response?.data.message)
      }
    } catch (error) {
      errorToast('Error: ' + (error.response?.data?.error || 'Failed to connect to the API. Please try again.'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center ${isDarkMode ? 'dark bg-gray-900' : 'bg-gray-100'}`}>
      <div className={`max-w-3xl w-full mx-4 p-8 rounded-2xl shadow-xl transition-all duration-300 ${isDarkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'}`}>
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-600">
            Fake News Detector
          </h1>
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? <LuSunMoon/> : <FaRegMoon/>}
          </button>
        </div>

        {/* Description */}
        <p className="text-lg mb-8 opacity-80 font-medium">
          Paste a news article below to instantly check if it's real or fake. Powered by advanced AI for accurate detection.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your news article here..."
            className={`w-full h-64 p-4 rounded-lg border-2 resize-none focus:outline-none focus:ring-2 transition-all duration-200 ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white focus:ring-indigo-500' : 'bg-gray-50 border-gray-300 text-gray-900 focus:ring-indigo-400'}`}
          ></textarea>
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2`}
          >
            {isLoading ? (
              <>
                <i className="fas fa-spinner fa-spin"></i>
                <span>Analyzing...</span>
              </>
            ) : (
              <span>Analyze News</span>
            )}
          </button>
        </form>

    
      </div>
    </div>
  );
};

export default App;