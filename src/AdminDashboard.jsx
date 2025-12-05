// src/AdminDashboard.jsx
import { useEffect, useState } from "react";
import { supabase } from "./supabase";

export default function AdminDashboard() {
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState("all");

    async function loadResults() {
        setLoading(true);
        try {
            const { data, error } = await supabase
                .from('mbti_results')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setResults(data || []);
        } catch (error) {
            console.error("Error loading results:", error);
        } finally {
            setLoading(false);
        }
    }

    async function handleDelete(id) {
        if (!confirm("Delete this result?")) return;
        try {
            const { error } = await supabase
                .from('mbti_results')
                .delete()
                .eq('id', id);

            if (error) throw error;
            setResults(prev => prev.filter(r => r.id !== id));
        } catch (error) {
            console.error("Error deleting:", error);
            alert("Could not delete result");
        }
    }

    function handleExportCSV() {
        const csv = [
            ["Name", "MBTI Type", "Date"],
            ...results.map(r => [
                r.name,
                r.mbti,
                r.created_at ? new Date(r.created_at).toLocaleString() : ""
            ])
        ]
            .map(row => row.join(","))
            .join("\n");

        const blob = new Blob([csv], { type: "text/csv" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `mbti-results-${Date.now()}.csv`;
        a.click();
    }

    useEffect(() => {
        loadResults();
    }, []);

    const filteredResults = filter === "all"
        ? results
        : results.filter(r => r.mbti === filter);

    const typeCounts = results.reduce((acc, r) => {
        acc[r.mbti] = (acc[r.mbti] || 0) + 1;
        return acc;
    }, {});

    return (
        <div className="admin-container">
            <div className="admin-header">
                <h1>📊 Admin Dashboard</h1>
                <div className="admin-actions">
                    <button className="btn-refresh" onClick={loadResults}>
                        🔄 Refresh
                    </button>
                    <button className="btn-export" onClick={handleExportCSV}>
                        📥 Export CSV
                    </button>
                </div>
            </div>

            <div className="stats-grid">
                <div className="stat-card">
                    <h3>Total Students</h3>
                    <p className="stat-number">{results.length}</p>
                </div>
                <div className="stat-card">
                    <h3>Unique Types</h3>
                    <p className="stat-number">{Object.keys(typeCounts).length}</p>
                </div>
                <div className="stat-card">
                    <h3>Most Common</h3>
                    <p className="stat-number">
                        {Object.entries(typeCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A"}
                    </p>
                </div>
            </div>

            <div className="filter-section">
                <label>Filter by Type:</label>
                <select value={filter} onChange={e => setFilter(e.target.value)} className="filter-select">
                    <option value="all">All Types ({results.length})</option>
                    {Object.entries(typeCounts)
                        .sort((a, b) => a[0].localeCompare(b[0]))
                        .map(([type, count]) => (
                            <option key={type} value={type}>
                                {type} ({count})
                            </option>
                        ))}
                </select>
            </div>

            {loading ? (
                <p className="loading">Loading results...</p>
            ) : filteredResults.length === 0 ? (
                <p className="no-data">No results yet. Students need to take the quiz first.</p>
            ) : (
                <div className="table-container">
                    <table className="results-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Name</th>
                                <th>MBTI Type</th>
                                <th>Date & Time</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredResults.map((result, index) => (
                                <tr key={result.id}>
                                    <td>{index + 1}</td>
                                    <td>{result.name}</td>
                                    <td>
                                        <span className="mbti-badge">{result.mbti}</span>
                                    </td>
                                    <td>
                                        {result.created_at
                                            ? new Date(result.created_at).toLocaleString()
                                            : "N/A"}
                                    </td>
                                    <td>
                                        <button
                                            className="btn-delete"
                                            onClick={() => handleDelete(result.id)}
                                        >
                                            🗑️
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
