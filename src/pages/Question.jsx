import { useParams, useNavigate } from "react-router-dom";
import questions from "../data/questions";
import QuestionCard from "../components/QuestionCard";
import ProgressBar from "../components/ProgressBar";
import { useState } from "react";
import "../styles/Question.css";

export default function Question({ answers, setAnswers })
{
    const { id } = useParams();
    const navigate = useNavigate();
    const qIndex = parseInt(id, 10) - 1;
    const question = questions[qIndex];

    const [selected, setSelected] = useState(answers[question.id] || null);

    const handleOptionSelect = (option) => {
        setSelected(option);
    };

    const handleNext = () =>
    {
        if (!selected) return; // require selection

        const updated = { ...answers, [question.id]: selected };
        setAnswers(updated);

        if (qIndex + 1 < questions.length)
        {
            navigate(`/question/${qIndex + 2}`);
        } else
        {
            localStorage.setItem("quizAnswers", JSON.stringify(answers));
            navigate("/results");
        }
    };

    return (
        <div className="question-page">
            {/* Progress Circle */}
            <ProgressBar current={qIndex + 1} total={questions.length} />
            {/* Question + options */}
            <div className="question-frame">
                <QuestionCard
                    question={question.question}
                    options={question.options}
                    selected={selected}
                    onSelect={handleOptionSelect}
                />

                {/* Navigation buttons under the answers */}
                <div className="navigation-frame">
                    <button
                        className="back-button"
                        onClick={() => {
                            if (qIndex === 0) {
                                navigate("/");
                            } else {
                                navigate(`/question/${qIndex}`);
                            }
                        }}
                    >
                        ← Back
                    </button>
                    <button
                        className="next-button"
                        onClick={handleNext}
                        disabled={!selected} // optional
                    >
                        {qIndex + 1 === questions.length ? "Discover Results" : "Next Question"}
                    </button>
                </div>
            </div>
        </div>
    );
}


