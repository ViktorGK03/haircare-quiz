import React, { useState } from "react";
import "../styles/Question.css";

export default function QuestionCard({ question, options, selected, onSelect })
{
    return (
        <div className="question-card">
            <div className="question-text-frame">
                <h2 className="question-text">{question}</h2>
            </div>

            <div className="options-frame">
                {options.map((opt, idx) => (
                    <div
                        key={idx}
                        className={`option-button ${selected === opt ? "selected" : ""}`}
                        onClick={() => onSelect(opt)}
                    >
                        {opt}
                    </div>
                ))}
            </div>
        </div>
    );
}


