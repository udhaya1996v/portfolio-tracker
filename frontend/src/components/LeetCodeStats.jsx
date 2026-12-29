
import { useEffect, useState } from "react";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function LeetCodeStats() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadLeetCodeData() {
      try {
        const response = await fetch(`${API_URL}/api/leetcode`);

        if (!response.ok) {
          throw new Error("Unable to fetch LeetCode data");
        }

        const data = await response.json();

        if (!data?.submitStats?.acSubmissionNum) {
          throw new Error("Invalid LeetCode response");
        }

        setStats(data);
      } catch (err) {
        console.error("LeetCode Stats Error:", err);
        setError("Unable to load LeetCode information.");
      } finally {
        setLoading(false);
      }
    }

    loadLeetCodeData();
  }, []);

  if (loading) {
    return <p className="text-center py-10">Loading LeetCode stats...</p>;
  }

  if (error) {
    return <p className="text-center py-10 text-red-500">{error}</p>;
  }

  const submissions = stats.submitStats.acSubmissionNum;

  const total = submissions.find(
    (item) => item.difficulty === "All"
  );

  return (
    <section id="leetcode" className="bg-white py-20">
      <div className="container">
        <div className="text-center mb-12">
          <p className="text-orange-500 font-semibold mb-2">
            MY CODING PROFILE
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            LeetCode Activity
          </h2>

          <p className="text-gray-600 mt-3">
            My problem-solving progress on LeetCode.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-orange-50 rounded-2xl p-8 text-center mb-6">
            <h3 className="text-4xl font-bold text-orange-600">
              {total?.count ?? 0}
            </h3>
            <p className="text-gray-600 mt-2">Problems Solved</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {["Easy", "Medium", "Hard"].map((difficulty) => {
              const item = submissions.find(
                (entry) => entry.difficulty === difficulty
              );

              return (
                <div
                  key={difficulty}
                  className="bg-gray-50 rounded-xl p-6 text-center shadow-sm"
                >
                  <h4 className="font-bold text-lg">{difficulty}</h4>
                  <p className="text-3xl font-bold text-orange-600 mt-3">
                    {item?.count ?? 0}
                  </p>
                  <p className="text-gray-500 text-sm mt-1">Solved</p>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-8">
            <a
              href="https://leetcode.com/u/udhayavadivel1996/"
              target="_blank"
              rel="noreferrer"
              className="inline-block bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition"
            >
              Visit LeetCode Profile →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LeetCodeStats;
