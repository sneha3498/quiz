import React, { useState } from 'react';
import './App.css';
import Quiz from './Quiz';
import { quizData } from './questions';

// Import the icons
import { FaHtml5, FaCss3Alt, FaJsSquare, FaPython, FaJava } from 'react-icons/fa';
import { SiC } from 'react-icons/si';

function App() {
  const [selectedLanguage, setSelectedLanguage] = useState(null);
  const languages = Object.keys(quizData);

  const languageIcons = {
    HTML: <FaHtml5 />,
    CSS: <FaCss3Alt />,
    JavaScript: <FaJsSquare />,
    Python: <FaPython />,
    Java: <FaJava />,
    C: <SiC />,
  };

  const handleLanguageSelect = (language) => {
    setSelectedLanguage(language);
  };

  const handleBackToSelection = () => {
    setSelectedLanguage(null);
  };

  return (
    // By replacing your file with this code, the stray '/>' will be removed.
    // Please do not add any other characters around this div.
    <div className="App">
      <header className="App-header">
        <h1>Programming Language Quiz</h1>
      </header>
      <main>
        {!selectedLanguage ? (
          <div className="language-selection">
            <h2>Choose a Language</h2>
            <div className="language-buttons">
              {languages.map((language) => (
                <button key={language} onClick={() => handleLanguageSelect(language)}>
                  <span className="language-icon">{languageIcons[language]}</span>
                  {language}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <Quiz language={selectedLanguage} onBack={handleBackToSelection} />
        )}
      </main>
    </div>
  );
}

export default App;
