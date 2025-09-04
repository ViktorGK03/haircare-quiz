// src/pages/Start.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import bgImg from "../assets/pexels-taryn-elliott-4426553.jpg";
import "../styles/Start.css";

export default function Start()
{
    const navigate = useNavigate();

    return (
        <div className="start-page">
            <div
                className="background-image"
                style={{ backgroundImage: `url(${bgImg})` }}
            ></div>
            <div className="overlay"></div>

            <div className="content-frame">
                <div className="title-frame">
                    <h1 className="title">Build a self care routine suitable for you</h1>
                    <p className="subtitle">
                        Take out test to get a personalised self care routine based on your needs.
                    </p>
                </div>

                <div
                    className="start-button"
                    onClick={() => navigate("/question/1")}
                >
                    <span>Start the quiz</span>
                </div>
            </div>
        </div>
    );
}

