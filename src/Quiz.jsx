// src/Quiz.jsx
import { useState } from "react";
import { rounds, typeDescriptions } from "./mbtiData";
import { supabase } from "./supabase";

export default function Quiz() {
    const [currentRoundIndex, setCurrentRoundIndex] = useState(0);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [scores, setScores] = useState({
        E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0
    });
    const [finished, setFinished] = useState(false);
    const [studentName, setStudentName] = useState("");
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    const [error, setError] = useState("");

    function handleAnswer(typeLetter) {
        setScores(prev => ({
            ...prev,
            [typeLetter]: prev[typeLetter] + 1
        }));

        const currentRound = rounds[currentRoundIndex];
        const isLastQuestion = currentQuestionIndex === currentRound.questions.length - 1;
        const isLastRound = currentRoundIndex === rounds.length - 1;

        if (!isLastQuestion) {
            setCurrentQuestionIndex(prev => prev + 1);
        } else if (!isLastRound) {
            setCurrentRoundIndex(prev => prev + 1);
            setCurrentQuestionIndex(0);
        } else {
            setFinished(true);
        }
    }

    function getResultLetters() {
        return (
            (scores.E >= scores.I ? "E" : "I") +
            (scores.S >= scores.N ? "S" : "N") +
            (scores.T >= scores.F ? "T" : "F") +
            (scores.J >= scores.P ? "J" : "P")
        );
    }

    async function handleSaveResult() {
        if (!studentName.trim()) {
            setError("Please enter your name");
            return;
        }

        setError("");
        setSaving(true);

        try {
            const result = getResultLetters();
            const { error: supabaseError } = await supabase
                .from('mbti_results')
                .insert([{ name: studentName.trim(), mbti: result }]);

            if (supabaseError) throw supabaseError;
            setSaved(true);
        } catch (e) {
            console.error("Save error:", e);
            setError("Could not save. Check console for details.");
        } finally {
            setSaving(false);
        }
    }

    function handleRestart() {
        setCurrentRoundIndex(0);
        setCurrentQuestionIndex(0);
        setScores({ E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 });
        setFinished(false);
        setStudentName("");
        setSaved(false);
        setError("");
    }

    if (finished) {
        const result = getResultLetters();
        const letters = result.split("");

        return (
            <div className="card">
                <h1>🎉 Your MBTI Type</h1>
                <div className="result-type">{result}</div>

                <div className="result-grid">
                    {letters.map((letter, idx) => (
                        <div key={`${letter}-${idx}`} className="result-letter">
                            <h2>{letter}</h2>
                            <div className="result-desc">{typeDescriptions[letter]}</div>
                        </div>
                    ))}
                </div>

                {!saved ? (
                    <div>
                        <label className="input-label">
                            Your Full Name:
                        </label>
                        <input
                            type="text"
                            value={studentName}
                            onChange={(e) => setStudentName(e.target.value)}
                            className="input"
                            placeholder="Enter your name"
                        />

                        {error && <div className="error">{error}</div>}

                        <button
                            className="primary"
                            onClick={handleSaveResult}
                            disabled={saving}
                        >
                            {saving ? "Saving..." : "Save My Result"}
                        </button>
                    </div>
                ) : (
                    <div>
                        <div className="success">✅ Result saved successfully!</div>
                        <button className="secondary" onClick={handleRestart}>
                            Take Quiz Again
                        </button>
                    </div>
                )}
            </div>
        );
    }

    const currentRound = rounds[currentRoundIndex];
    const currentQuestion = currentRound.questions[currentQuestionIndex];
    const totalQuestions = rounds.reduce((sum, r) => sum + r.questions.length, 0);
    const currentNum = rounds.slice(0, currentRoundIndex)
        .reduce((sum, r) => sum + r.questions.length, 0) + currentQuestionIndex + 1;

    return (
        <div className="card">
            <h1>MBTI Personality Quiz</h1>
            <div className="subtitle">
                Round {currentRoundIndex + 1}: {currentRound.title}
            </div>
            <div className="hint">{currentRound.description}</div>

            <div className="progress-bar">
                <div
                    className="progress-fill"
                    style={{ width: `${(currentNum / totalQuestions) * 100}%` }}
                />
            </div>
            <div className="progress-text">
                Question {currentNum} / {totalQuestions}
            </div>

            <div className="question">
                <div>{currentQuestion.text}</div>
            </div>

            <div className="options">
                {currentQuestion.options.map((opt, idx) => (
                    <button
                        key={`${opt.type}-${idx}`}
                        className="option"
                        onClick={() => handleAnswer(opt.type)}
                    >
                        {opt.label}
                    </button>
                ))}
            </div>
        </div>
    );
}
