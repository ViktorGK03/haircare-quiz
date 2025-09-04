import React from "react";
import "../styles/Question.css";

export default function ProgressBar({ current, total })
{
    const percentage = (current / total) * 100;

    return (
        <div className="progress-circle">
            <svg viewBox="0 0 36 36">
                <path
                    d="M18 2.0845
             a 15.9155 15.9155 0 0 1 0 31.831
             a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="#EEF7FB"
                    strokeWidth="3"
                />
                <path
                    d="M18 2.0845
             a 15.9155 15.9155 0 0 1 0 31.831
             a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="#AADDF3"
                    strokeWidth="3"
                    strokeDasharray={`${percentage}, 100`}
                    strokeLinecap="round"
                />
            </svg>
            <div className="progress-circle-inner">{current}/{total}</div>
        </div>
    );
}
