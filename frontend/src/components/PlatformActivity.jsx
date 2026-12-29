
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

  useEffect(() => {
    async function fetchPlatformData() {
      const requests = [
        { key: "github", url: `${API_URL}/api/github` },
        { key: "repos", url: `${API_URL}/api/github/repos` },
        { key: "leetcode", url: `${API_URL}/api/leetcode` },
        { key: "activity", url: `${API_URL}/api/github/activity` },
      ];

      const results = await Promise.allSettled(
        requests.map(async (request) => {
          const response = await fetch(request.url);

          if (!response.ok) {
            throw new Error(`${request.key} API failed`);
          }

          return response.json();
        })
      );

      results.forEach((result, index) => {
        if (result.status !== "fulfilled") {
          console.error(
            `${requests[index].key} API error:`,
            result.reason
          );
          return;
        }

        const data = result.value;

        switch (requests[index].key) {
          case "github":
            setGithub(data);
            break;
          case "repos":
            setRepositories(Array.isArray(data) ? data : []);
            break;
          case "leetcode":
            setLeetcode(data);
            break;
          case "activity":
            setGithubActivity(data || {});
            break;
          default:
            break;
        }
      });

      setLoading(false);
    }

    fetchPlatformData();
  }, []);

  const submissions =
    leetcode?.submitStats?.acSubmissionNum || [];

  const getCount = (difficulty) =>
    submissions.find(
      (item) => item.difficulty === difficulty
    )?.count || 0;

  const leetcodeChartData = [
    { difficulty: "Easy", count: getCount("Easy") },
    { difficulty: "Medium", count: getCount("Medium") },
    { difficulty: "Hard", count: getCount("Hard") },
  ];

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
      className="bg-gray-950 text-white py-16 px-6 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-3">
          Live Platform Activity
        </h2>

        <p className="text-gray-400 text-center mb-10">
          Real statistics from my GitHub and LeetCode profiles.
        </p>

        {loading && (
          <p className="text-center text-gray-400 mb-6">
            Loading platform activity...
          </p>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          {/* GitHub */}
          <div className="bg-gray-900 rounded-xl p-6">
            <h3 className="text-xl font-semibold mb-4">
              GitHub
            </h3>

            <p className="text-3xl font-bold text-green-400">
              {github?.public_repos ?? "--"}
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
                    {repo.description || "No description available"}
                  </p>
                </a>
              ))}
            </div>

            {!loading && !github && (
              <p className="text-sm text-yellow-400 mt-3">
                GitHub statistics are temporarily unavailable.
              </p>
            )}

            <a
              href="https://github.com/udhaya1996v"
              target="_blank"
              rel="noreferrer"
              className="inline-block mt-5 text-green-400"
            >
              View GitHub Profile →
            </a>

            <div className="mt-8">
              <h4 className="font-semibold mb-4">
                Recent GitHub Activity
              </h4>

              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={githubChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="day" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" allowDecimals={false} />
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

            <div className="mt-8">
              <h4 className="font-semibold mb-4">
                Problems by Difficulty
              </h4>

              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={leetcodeChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="difficulty" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" allowDecimals={false} />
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
            </div>

            {!loading && !leetcode && (
              <p className="text-sm text-yellow-400 mt-3">
                LeetCode statistics are temporarily unavailable.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default PlatformActivity;
