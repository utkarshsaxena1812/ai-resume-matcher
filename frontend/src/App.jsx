import { useState } from "react";
import axios from "axios";

function App() {
  const [resume, setResume] = useState(null);
  const [jd, setJd] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!resume || !jd) {
      alert("Please upload resume and add job description!");
      return;
    }

    const formData = new FormData();
    formData.append("resume", resume);
    formData.append("job_description", jd);

    try {
      setLoading(true);
      const response = await axios.post("http://127.0.0.1:5000/match", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Check backend is running!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="font-sans bg-gray-950 text-gray-100">
      {/* Landing Section */}
      <section className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-700 text-center px-6">
        <h1 className="text-6xl font-extrabold mb-4 drop-shadow-lg">
          AI Resume Matcher
        </h1>
        <p className="text-lg mb-6 max-w-2xl text-gray-200">
          Upload your resume and job description. Get an instant match score with a detailed preview.
        </p>
        <a href="#matcher">
          <button className="bg-cyan-400 text-gray-900 font-semibold px-6 py-3 rounded-xl shadow-lg hover:bg-cyan-300 transition">
            Try it Now
          </button>
        </a>
      </section>

      {/* Matcher Section */}
  <section
    id="matcher"
    className="min-h-screen flex items-center justify-center px-6 py-12 bg-gray-950"
  >
    <div className="w-full max-w-3xl">
      <div className="bg-gray-900/80 backdrop-blur-lg shadow-2xl rounded-2xl p-8 border border-gray-700">
        <h2 className="text-2xl font-bold text-center mb-6 text-cyan-400">
          Upload Resume & Job Description
        </h2>

        {/* Resume Upload */}
        <input
          type="file"
          accept=".pdf,.docx"
          onChange={(e) => setResume(e.target.files[0])}
          className="mb-4 block w-full border border-gray-700 bg-gray-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
        />

        {/* Job Description */}
        <textarea
          placeholder="Paste Job Description here"
          value={jd}
          onChange={(e) => setJd(e.target.value)}
          className="block w-full border border-gray-700 bg-gray-800 rounded-lg p-3 mb-4 h-32 resize-none text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
        />

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-gray-900 px-4 py-2 rounded-lg font-semibold transition disabled:opacity-50"
        >
          {loading ? "Matching..." : "Match Resume"}
        </button>

        {/* Result */}
        {result && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2 text-cyan-300">
              Match Score
            </h3>
            <div className="w-full bg-gray-700 rounded-full h-5 overflow-hidden">
              <div
                className={`h-5 text-xs flex items-center justify-center text-white font-semibold transition-all duration-700 ${
                  result.match_score >= 70
                    ? "bg-green-500"
                    : result.match_score >= 40
                    ? "bg-yellow-500"
                    : "bg-red-500"
                }`}
                style={{ width: `${result.match_score}%` }}
              >
                {result.match_score}%
              </div>
             </div>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-cyan-300">
              Resume Preview
            </h3>
            <p className="bg-gray-800 border border-gray-700 rounded-lg p-3 text-sm max-h-40 overflow-y-auto text-gray-200">
              {result.resume_text}
            </p>
          </div>
        )}
      </div>
    </div>
  </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 py-4 text-center text-sm border-t border-gray-800">
        Made with ❤️ by <span className="text-cyan-400">Utkarsh</span> | AI Resume Matcher
      </footer>
    </div>
  );
}

export default App;
