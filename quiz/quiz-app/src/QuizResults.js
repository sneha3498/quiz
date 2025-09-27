import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const QuizResults = ({ score, totalQuestions, onBack }) => {
  const correctAnswers = score;
  const incorrectAnswers = totalQuestions - score;
  const performance = Math.round((correctAnswers / totalQuestions) * 100);

  const data = {
    labels: ['Correct', 'Incorrect'],
    datasets: [
      {
        data: [correctAnswers, incorrectAnswers],
        backgroundColor: ['#34d399', '#f87171'],
        borderColor: ['#1f2937', '#1f2937'],
        borderWidth: 3,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    cutout: '80%',
  };

  return (
    <div className="results-container">
      <h2 className="results-title">Quiz Completed!</h2>

      <div className="results-layout">
        <div className="chart-container">
          <Doughnut data={data} options={options} />
          <div className="performance-text">{performance}%</div>
        </div>

        <div className="stats-container">
          <div className="stat-item">
            <div className="stat-label">Total Questions</div>
            <div className="stat-value">{totalQuestions}</div>
          </div>
          <div className="stat-item correct">
            <div className="stat-label">Correct Answers</div>
            <div className="stat-value">{correctAnswers}</div>
          </div>
          <div className="stat-item incorrect">
            <div className="stat-label">Incorrect Answers</div>
            <div className="stat-value">{incorrectAnswers}</div>
          </div>
        </div>
      </div>

      <button className="try-again-btn" onClick={onBack}>
        Try Another Quiz
      </button>
    </div>
  );
};

export default QuizResults;