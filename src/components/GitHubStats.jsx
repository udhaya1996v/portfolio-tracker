import { useEffect, useState } from "react";

// Fallback descriptions for repositories
const repositoryDescriptions = {
  "ai-document-chatbot":
    "AI-powered chatbot that answers questions based on uploaded documents.",

  "ecommerce-app":
    "Full-stack e-commerce application with user authentication, product listings, shopping cart, and order management.",

  "Recipe-Finder":
    "React application for discovering delicious recipes and exploring different food ideas.",

  "Student-Management":
    "Application for managing student details, academic records, and student information.",

  "Library-Management-Database-System":
    "Database management system for organizing library books and maintaining library records.",
};

function GitHubStats() {
  const [profile, setProfile] = useState(null);
  const [repositories, setRepositories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadGitHubData() {
      try {
        const [profileResponse, repoResponse] = await Promise.all([
          fetch("https://api.github.com/users/udhaya1996v"),
          fetch(
            "https://api.github.com/users/udhaya1996v/repos?sort=updated&per_page=6",
          ),
        ]);

        if (!profileResponse.ok || !repoResponse.ok) {
          throw new Error("Unable to load GitHub data");
        }

        const profileData = await profileResponse.json();
        const repoData = await repoResponse.json();

        setProfile(profileData);
        setRepositories(repoData);
      } catch (err) {
        setError("Unable to load GitHub information. Please try again later.");
      } finally {
        setLoading(false);
      }
    }

    loadGitHubData();
  }, []);

  if (loading) {
    return <p className="text-center py-16">Loading GitHub profile...</p>;
  }

  if (error) {
    return <p className="text-center py-16 text-red-500">{error}</p>;
  }

  return (
    <section id="github" className="bg-blue-50 py-20">
      <div className="container">
        <div className="text-center mb-12">
          <p className="text-blue-600 font-semibold mb-2">MY CODING PROFILE</p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            GitHub Activity
          </h2>

          <p className="text-gray-600 mt-3">
            Explore my GitHub profile and latest repositories.
          </p>
        </div>

        <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-lg p-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <img
              src={profile.avatar_url}
              alt="GitHub profile"
              className="w-28 h-28 rounded-full border-4 border-blue-100"
            />

            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold text-gray-900">
                {profile.name || profile.login}
              </h3>

              <p className="text-blue-600 mt-1">@{profile.login}</p>

              <p className="text-gray-600 mt-3">
                {profile.bio || "GitHub developer profile"}
              </p>

              <a
                href={profile.html_url}
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-4 bg-gray-900 text-white px-5 py-2 rounded-lg hover:bg-blue-600 transition"
              >
                Visit GitHub →
              </a>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-10 text-center">
            <div className="bg-blue-50 rounded-xl p-5">
              <h4 className="text-2xl font-bold text-blue-600">
                {profile.public_repos}
              </h4>
              <p className="text-gray-600 text-sm">Repositories</p>
            </div>

            <div className="bg-purple-50 rounded-xl p-5">
              <h4 className="text-2xl font-bold text-purple-600">
                {profile.followers}
              </h4>
              <p className="text-gray-600 text-sm">Followers</p>
            </div>

            <div className="bg-indigo-50 rounded-xl p-5">
              <h4 className="text-2xl font-bold text-indigo-600">
                {profile.following}
              </h4>
              <p className="text-gray-600 text-sm">Following</p>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center mb-8">
            Latest Repositories
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {repositories.map((repo) => (
              <div
                key={repo.id}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition flex flex-col h-full min-w-0"
              >
                <h4 className="text-lg font-bold text-blue-600 break-words">
                  {repo.name}
                </h4>

                <p className="text-gray-600 text-sm mt-3 min-h-16 break-words">
                  {repo.description ||
                    repositoryDescriptions[repo.name] ||
                    "Explore this repository to learn more about the project and its implementation."}
                </p>

              <p className="text-sm text-gray-500 mt-4">
  Language: {
    repo.name === "Library-Management-Database-System"
      ? "MongoDB"
      : repo.language || "Not specified"
  }
</p>

                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block mt-auto pt-5 font-semibold text-gray-900 hover:text-blue-600"
                >
                  View Repository →
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default GitHubStats;
