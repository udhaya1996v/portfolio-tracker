
import LeetCodeProblems from "../components/LeetCodeProblems";
import { useEffect, useState } from "react";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function Tracker() {
  const [leetcode, setLeetcode] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchLeetCodeStats() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/api/leetcode`);

        if (!response.ok) {
          throw new Error("Unable to fetch LeetCode statistics.");
        }

        const data = await response.json();
        setLeetcode(data);
      } catch (err) {
        console.error("LeetCode fetch error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchLeetCodeStats();
  }, []);

  const submissions =
    leetcode?.submitStats?.acSubmissionNum || [];

  const getLeetCodeCount = (difficulty) =>
    submissions.find(
      (item) => item.difficulty === difficulty
    )?.count || 0;

  const stats = [
    {
      title: "Total Solved",
      count: getLeetCodeCount("All"),
      color: "bg-orange-50 text-orange-600",
      icon: "🏆",
    },
    {
      title: "Easy",
      count: getLeetCodeCount("Easy"),
      color: "bg-green-50 text-green-600",
      icon: "🟢",
    },
    {
      title: "Medium",
      count: getLeetCodeCount("Medium"),
      color: "bg-yellow-50 text-yellow-600",
      icon: "🟡",
    },
    {
      title: "Hard",
      count: getLeetCodeCount("Hard"),
      color: "bg-red-50 text-red-600",
      icon: "🔴",
    },
  ];

  return (
    <section
      id="tracker"
      className="section-padding bg-gradient-to-br from-blue-50 via-white to-indigo-50"
    >
      <div className="container">

        {/* Heading */}
        <div className="text-center mb-14">
          <span className="inline-block bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            My Coding Journey
          </span>

          <h2 className="text-4xl font-bold text-gray-900 mb-5">
            LeetCode DSA Tracker
          </h2>

          <div className="w-20 h-1 bg-orange-500 rounded-full mx-auto"></div>

          <p className="text-gray-600 mt-6 max-w-2xl mx-auto">
            Automatically track my problem-solving progress
            using real data from my LeetCode profile.
          </p>
        </div>

        {/* LeetCode Profile */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">
                LeetCode Statistics
              </h3>

              <p className="text-gray-500 mt-2">
                Username: udhayavadivel1996
              </p>
            </div>

            <a
              href="https://leetcode.com/u/udhayavadivel1996/"
              target="_blank"
              rel="noreferrer"
              className="bg-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-orange-600 transition"
            >
              View LeetCode Profile →
            </a>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="bg-white p-10 rounded-2xl text-center shadow-sm">
            <p className="text-gray-600">
              Loading LeetCode statistics...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="bg-red-50 border border-red-200 p-8 rounded-2xl text-center">
            <p className="text-red-600 font-semibold">
              {error}
            </p>
            <p className="text-sm text-gray-600 mt-2">
              Please try again later.
            </p>
          </div>
        )}

        {/* Statistics */}
        {!loading && !error && leetcode && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              {stats.map((stat) => (
                <div
                  key={stat.title}
                  className="bg-white p-7 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-500 font-medium">
                        {stat.title}
                      </p>

                      <h3 className="text-4xl font-bold text-gray-900 mt-3">
                        {stat.count}
                      </h3>
                    </div>

                    <div className={`${stat.color} w-14 h-14 rounded-xl flex items-center justify-center text-2xl`}>
                      {stat.icon}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Progress */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-10">
              <h3 className="text-2xl font-bold text-gray-900">
                Problem Solving Progress
              </h3>

              <p className="text-gray-500 mt-2 mb-6">
                Your accepted problems by difficulty.
              </p>

              {stats.slice(1).map((stat) => {
                const total = getLeetCodeCount("All");
                const percentage =
                  total === 0
                    ? 0
                    : Math.round((stat.count / total) * 100);

                return (
                  <div key={stat.title} className="mb-5">
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold text-gray-700">
                        {stat.title}
                      </span>

                      <span className="text-gray-600">
                        {stat.count} ({percentage}%)
                      </span>
                    </div>

                    <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-orange-500 rounded-full transition-all duration-700"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* Recent Accepted Problems */}
        <div className="mt-12">
          <LeetCodeProblems />
        </div>

        {/* Information */}
        <div className="mt-8 text-center text-sm text-gray-500">
          Statistics are retrieved from the LeetCode data service.
          Updates depend on API availability and refresh.
        </div>

      </div>
    </section>
  );
}

export default Tracker;
