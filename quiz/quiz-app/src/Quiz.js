import React, { useState } from 'react';
import { quizData } from './questions';
import QuizResults from './QuizResults';

const Quiz = ({ language, onBack }) => {
  // --- THESE LINES ARE THE FIX ---
  // You need to define the state variables here before you can use them.
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);

  // And you need to define the 'questions' variable
  const questions = quizData[language];
  // ------------------------------------

  const handleAnswerOptionClick = (option) => {
    if (selectedOption) return;

    setSelectedOption(option);
    if (option === questions[currentQuestion].answer) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowScore(true);
    }
  };

  const currentAnswers = questions[currentQuestion];
  const correctAnswer = currentAnswers.answer;

  return (
    <div className="quiz-container">
      {showScore ? (
        <QuizResults
          score={score}
          totalQuestions={questions.length}
          onBack={onBack}
        />
      ) : (
        <>
          <div className="question-section">
            <div className="question-count">
              <span>Question {currentQuestion + 1}</span>/{questions.length}
            </div>
            <div className="question-text">{currentAnswers.question}</div>
          </div>
          <div className="answer-section">
            {currentAnswers.options.map((option, index) => {
              const isCorrect = option === correctAnswer;
              const isSelected = selectedOption === option;
              let buttonClass = '';
              let icon = null;

              if (selectedOption) {
                if (isCorrect) {
                  buttonClass = 'correct';
                  icon = '✔️';
                } else if (isSelected) {
                  buttonClass = 'incorrect';
                  icon = '❌';
                }
              }

              return (
                <button
                  key={index}
                  onClick={() => handleAnswerOptionClick(option)}
                  className={`${buttonClass} ${selectedOption ? 'disabled' : ''}`}
                  disabled={selectedOption}
                >
                  {option}
                  {icon && <span className="tick-icon">{icon}</span>}
                </button>
              );
            })}
          </div>
          {selectedOption && (
            <div className="next-section">
              {!(selectedOption === correctAnswer) && (
                <p>Correct Answer: {correctAnswer}</p>
              )}
              <button onClick={handleNextQuestion}>Next</button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Quiz;
