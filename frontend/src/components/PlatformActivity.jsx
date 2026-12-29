
import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function getDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function PlatformActivity() {
  const [github, setGithub] = useState(null);
  const [repositories, setRepositories] = useState([]);
  const [leetcode, setLeetcode] = useState(null);
  const [githubActivity, setGithubActivity] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchPlatformData() {
      try {
        const [
          githubResponse,
          repoResponse,
          leetcodeResponse,
          activityResponse,
        ] = await Promise.all([
          fetch(`${API_URL}/api/github`),
          fetch(`${API_URL}/api/github/repos`),
          fetch(`${API_URL}/api/leetcode`),
          fetch(`${API_URL}/api/github/activity`),
        ]);

        if (
          !githubResponse.ok ||
          !repoResponse.ok ||
          !leetcodeResponse.ok ||
          !activityResponse.ok
        ) {
          throw new Error("Unable to load platform data");
        }

        const githubData = await githubResponse.json();
        const repoData = await repoResponse.json();
        const leetcodeData = await leetcodeResponse.json();
        const activityData = await activityResponse.json();

        setGithub(githubData);
        setRepositories(repoData);
        setLeetcode(leetcodeData);
        setGithubActivity(activityData);
      } catch (err) {
        setError(
          "Unable to load platform activity. Please check your backend."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchPlatformData();
  }, []);

  if (loading) {
    return (
      <p className="text-center py-8">
        Loading platform activity...
      </p>
    );
  }

  if (error) {
    return (
      <p className="text-center text-red-500 py-8">
        {error}
      </p>
    );
  }

  const submissions =
    leetcode?.submitStats?.acSubmissionNum || [];

  const getCount = (difficulty) =>
    submissions.find(
      (item) => item.difficulty === difficulty
    )?.count || 0;

  // LeetCode chart data
  const leetcodeChartData = [
    { difficulty: "Easy", count: getCount("Easy") },
    { difficulty: "Medium", count: getCount("Medium") },
    { difficulty: "Hard", count: getCount("Hard") },
  ];

  // GitHub activity for the last 7 days
  const githubChartData = Array.from(
    { length: 7 },
    (_, index) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - index));

      const dateKey = getDateKey(date);

      return {
        day: date.toLocaleDateString("en-US", {
          weekday: "short",
        }),
        commits: githubActivity[dateKey] || 0,
      };
    }
  );

  return (
    <section
      id="coding-activity"
      className="bg-gray-950 text-white py-16 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl font-bold text-center mb-3">
          Live Platform Activity
        </h2>

        <p className="text-gray-400 text-center mb-10">
          Real statistics from my GitHub and LeetCode profiles.
        </p>

        <div className="grid md:grid-cols-2 gap-6">

          {/* GitHub */}
          <div className="bg-gray-900 rounded-xl p-6">
            <h3 className="text-xl font-semibold mb-4">
              GitHub
            </h3>

            <p className="text-3xl font-bold text-green-400">
              {github?.public_repos ?? 0}
            </p>

            <p className="text-gray-400 mb-5">
              Public repositories
            </p>

            <div className="space-y-3">
              {repositories.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="block border-b border-gray-700 pb-2 hover:text-green-400"
                >
                  {repo.name}

                  <p className="text-sm text-gray-400">
                    {repo.description ||
                      "No description available"}
                  </p>
                </a>
              ))}
            </div>

            <a
              href="https://github.com/udhaya1996v"
              target="_blank"
              rel="noreferrer"
              className="inline-block mt-5 text-green-400"
            >
              View GitHub Profile →
            </a>

            {/* GitHub Chart */}
            <div className="mt-8">
              <h4 className="font-semibold mb-4">
                Recent GitHub Activity
              </h4>

              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={githubChartData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#374151"
                  />

                  <XAxis
                    dataKey="day"
                    stroke="#9ca3af"
                  />

                  <YAxis
                    stroke="#9ca3af"
                    allowDecimals={false}
                  />

                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1f2937",
                      border: "1px solid #374151",
                      color: "#fff",
                    }}
                  />

                  <Bar
                    dataKey="commits"
                    fill="#22c55e"
                    radius={[5, 5, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>

              <p className="text-xs text-gray-500 text-center">
                Public commits from recent GitHub events.
              </p>
            </div>
          </div>

          {/* LeetCode */}
          <div className="bg-gray-900 rounded-xl p-6">
            <h3 className="text-xl font-semibold mb-4">
              LeetCode
            </h3>

            <p className="text-3xl font-bold text-orange-400">
              {getCount("All")}
            </p>

            <p className="text-gray-400 mb-5">
              Accepted submissions
            </p>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-gray-800 rounded-lg p-3">
                <p className="text-green-400 text-xl font-bold">
                  {getCount("Easy")}
                </p>
                <p className="text-sm text-gray-400">Easy</p>
              </div>

              <div className="bg-gray-800 rounded-lg p-3">
                <p className="text-yellow-400 text-xl font-bold">
                  {getCount("Medium")}
                </p>
                <p className="text-sm text-gray-400">Medium</p>
              </div>

              <div className="bg-gray-800 rounded-lg p-3">
                <p className="text-red-400 text-xl font-bold">
                  {getCount("Hard")}
                </p>
                <p className="text-sm text-gray-400">Hard</p>
              </div>
            </div>

            <a
              href="https://leetcode.com/u/udhayavadivel1996/"
              target="_blank"
              rel="noreferrer"
              className="inline-block mt-5 text-orange-400"
            >
              View LeetCode Profile →
            </a>

            {/* LeetCode Chart */}
            <div className="mt-8">
              <h4 className="font-semibold mb-4">
                Problems by Difficulty
              </h4>

              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={leetcodeChartData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#374151"
                  />

                  <XAxis
                    dataKey="difficulty"
                    stroke="#9ca3af"
                  />

                  <YAxis
                    stroke="#9ca3af"
                    allowDecimals={false}
                  />

                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1f2937",
                      border: "1px solid #374151",
                      color: "#fff",
                    }}
                  />

                  <Bar
                    dataKey="count"
                    fill="#f97316"
                    radius={[5, 5, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>

              <p className="text-xs text-gray-500 text-center">
                Based on LeetCode accepted submission statistics.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default PlatformActivity;
