
import { useEffect, useState } from "react";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function LeetCodeProblems() {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchRecentProblems() {
      try {
        const response = await fetch(
          `${API_URL}/api/leetcode/recent`
        );

        if (!response.ok) {
          throw new Error("Unable to fetch LeetCode problems");
        }

        const data = await response.json();

        const uniqueProblems = [
          ...new Map(
            data.map((problem) => [
              problem.titleSlug,
              problem,
            ])
          ).values(),
        ];

        setProblems(uniqueProblems);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchRecentProblems();
  }, []);

  return (
<section className="bg-gradient-to-br from-indigo-900 to-blue-900 text-white rounded-2xl p-6 mt-8 shadow-lg">
     <h2 className="text-2xl font-bold mb-5 text-white">
  LeetCode Solved Problems
</h2>

      {loading ? (
        <p>Loading LeetCode problems...</p>
      ) : error ? (
        <p className="text-red-400">{error}</p>
      ) : problems.length === 0 ? (
        <p className="text-gray-400">
          No recent accepted problems found.
        </p>
      ) : (
        <div className="space-y-3">
          {problems.map((problem) => (
            <a
              key={problem.titleSlug}
              href={`https://leetcode.com/problems/${problem.titleSlug}/`}
              target="_blank"
              rel="noreferrer"
              className="block bg-gray-800 p-4 rounded-lg hover:bg-gray-700"
            >
             <p className="font-semibold text-white">
  {problem.title}
</p>
            
              <p className="text-sm text-green-400 mt-1">
                ✓ Accepted on LeetCode
              </p>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}

export default LeetCodeProblems;
