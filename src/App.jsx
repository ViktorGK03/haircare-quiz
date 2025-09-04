
// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Start from "./pages/Start";
import Question from "./pages/Question";
import Results from "./pages/Results";

export default function App() {
    const [answers, setAnswers] = useState({});

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Start />} />
                <Route
                    path="/question/:id"
                    element={<Question answers={answers} setAnswers={setAnswers} />}
                />
                <Route path="/results" element={<Results answers={answers} />} />
            </Routes>
        </BrowserRouter>
    );
}

