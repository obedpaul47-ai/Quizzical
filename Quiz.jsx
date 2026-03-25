import React, { useState, useEffect } from 'react';

export default function Quiz() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
        const [selectedAnswers, setSelectedAnswers] = useState({});
      const [showResults, setShowResults] = useState(false);
      const [score, setScore] = useState(0);

      // Handler to update the state when a radio button is clicked
      const handleOptionChange = (questionId, answer) => {
        if (showResults) return; // Prevent changing answers after submission
        setSelectedAnswers(prev => ({
          ...prev,
          [questionId]: answer
        }));
      };

      // Logic to calculate the score
      const handleSubmit = (e) => {
        e.preventDefault();
        let currentScore = 0;
        questions.forEach(q => {
          if (selectedAnswers[q.id] === q.correct_answer) {
            currentScore++;
          }
        });
        setScore(currentScore);
        setShowResults(true);
      };
            const getAnswerStyle = (question, answer) => {
        if (!showResults) return {};

        const isCorrect = answer === question.correct_answer;
        const isSelected = selectedAnswers[question.id] === answer;

        if (isCorrect) return { backgroundColor: "#94D7A2", border: "none" }; // Green for correct
        if (isSelected && !isCorrect) return { backgroundColor: "#F8BCBC", opacity: 0.5 }; // Red for wrong selection
        return { opacity: 0.5 }; // Fade out other options
      };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`https://opentdb.com/api.php?amount=5&category=21&difficulty=medium&type=multiple`);
        const data = await res.json();
        
        // Prepare the data: Combine and shuffle answers immediately
        const formattedQuestions = data.results.map((q, index) => {
          const allAnswers = [...q.incorrect_answers, q.correct_answer];
          return {
            ...q,
            id: index,
            // Simple random shuffle
            shuffledAnswers: allAnswers.sort(() => Math.random() - 0.5)
          };
        });

        setQuestions(formattedQuestions);
        setLoading(false);
      } catch (error) {
        console.error("Error:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <h1>Loading Quiz...</h1>;

  return (
    <form className="quiz-form" onSubmit={handleSubmit}> 
  {questions.map((q) => (
    <div key={q.id} className="question-block">
      
      <h2
        dangerouslySetInnerHTML={{ __html: q.question }}
      />
      <div className="options">
      {q.shuffledAnswers.map((answer, i) => {
        const style = getAnswerStyle(q, answer);
        return <div className="inputs" key={i}
        style={{ padding: '5px', borderRadius: '4px', ...style }}>
          <input
            type="radio"
            id={`q${q.id}-ans${i}`}
            name={`question-${q.id}`}
            value={answer}
            checked={selectedAnswers[q.id] === answer}
            onChange={() => handleOptionChange(q.id, answer)}
            disabled={showResults}
            required 
          />
          <label
            htmlFor={`q${q.id}-ans${i}`}
            dangerouslySetInnerHTML={{ __html: answer }}
          />
        </div>
      })}
      </div>

    </div>
  ))}

  {!showResults ? (
      <button type="submit">Check Answers</button>
    ) : (
      <div style={{ marginTop: '20px', textAlign: 'center' }}>
        <h2>You scored {score}/{questions.length} correct answers</h2>
        <button className="restat-btn" onClick={() => window.location.reload()}>Play Again</button>
      </div>
    )}
  </form>
);
}