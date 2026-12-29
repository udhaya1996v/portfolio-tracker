
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Test API
app.get("/", (req, res) => {
  res.json({
    message: "Portfolio Backend is running successfully!",
  });
});

// GitHub Profile API
app.get("/api/github", async (req, res) => {
  try {
    const response = await fetch(
  "https://api.github.com/users/udhaya1996v",
  {
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      Accept: "application/vnd.github+json",
    },
  }
);
console.log("GitHub response status:", response.status);
    if (!response.ok) {
  const errorBody = await response.text();

  console.error("GitHub API Status:", response.status);
  console.error("GitHub API Details:", errorBody);

  throw new Error(`GitHub API request failed: ${response.status}`);
}

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("GitHub API Error:", error.message);
    res.status(500).json({
      message: "Unable to fetch GitHub profile",
    });
  }
});

// GitHub Repositories API
app.get("/api/github/repos", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.github.com/users/udhaya1996v/repos?sort=updated&per_page=6",
      {
        headers: {
          Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
          Accept: "application/vnd.github+json",
        },
      }
    );

    if (!response.ok) {
      const errorBody = await response.text();
      console.error("GitHub Repositories Details:", errorBody);
      throw new Error(`GitHub repositories request failed: ${response.status}`);
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("GitHub Repositories Error:", error.message);
    res.status(500).json({
      message: "Unable to fetch GitHub repositories",
    });
  }
});


// GitHub Recent Activity API
app.get("/api/github/activity", async (req, res) => {
  try {
    const username = "udhaya1996v";

    const headers = {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      Accept: "application/vnd.github+json",
    };

    // Get current date in India
    const today = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());

    // Calculate Monday
    const [year, month, day] = today.split("-").map(Number);
    const mondayDate = new Date(Date.UTC(year, month - 1, day));

    const weekday = mondayDate.getUTCDay();
    const offset = weekday === 0 ? -6 : 1 - weekday;

    mondayDate.setUTCDate(mondayDate.getUTCDate() + offset);

    const monday = mondayDate.toISOString().split("T")[0];

    // Initialize seven days
    const commitsByDate = {};

    for (let i = 0; i < 7; i++) {
      const date = new Date(`${monday}T00:00:00Z`);
      date.setUTCDate(date.getUTCDate() + i);

      commitsByDate[date.toISOString().split("T")[0]] = 0;
    }

    const since = new Date(
      `${monday}T00:00:00+05:30`
    ).toISOString();

    const until = new Date().toISOString();

    // Fetch public repositories
    const reposResponse = await fetch(
      `https://api.github.com/users/${username}/repos?type=owner&per_page=100`,
      { headers }
    );

    if (!reposResponse.ok) {
      throw new Error(`Repositories API: ${reposResponse.status}`);
    }

    const repos = await reposResponse.json();

    // Fetch commits from each repository
    const results = await Promise.all(
      repos.map(async (repo) => {
        const url =
          `https://api.github.com/repos/${username}/${repo.name}/commits` +
          `?author=${username}&since=${encodeURIComponent(since)}` +
          `&until=${encodeURIComponent(until)}&per_page=100`;

        const response = await fetch(url, { headers });

        if (response.status === 409) return [];

        if (!response.ok) {
          console.error(
            `Commit API error (${repo.name}):`,
            response.status
          );
          return [];
        }

        return response.json();
      })
    );

    // Count commits by Indian date
    results.flat().forEach((commit) => {
      const commitDate = commit.commit?.author?.date;

      if (!commitDate) return;

      const dateKey = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Kolkata",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).format(new Date(commitDate));

      if (commitsByDate[dateKey] !== undefined) {
        commitsByDate[dateKey]++;
      }
    });

    console.log("GitHub weekly activity:", commitsByDate);

    res.json(commitsByDate);
  } catch (error) {
    console.error("GitHub Activity Error:", error.message);

    res.status(500).json({
      message: "Unable to fetch GitHub activity",
    });
  }
});

// LeetCode Profile API
app.get("/api/leetcode", async (req, res) => {
  try {
    const response = await fetch("https://leetcode.com/graphql/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: `
          query userProfile($username: String!) {
            matchedUser(username: $username) {
              username
              submitStats {
                acSubmissionNum {
                  difficulty
                  count
                }
              }
            }
          }
        `,
        variables: {
          username: "udhayavadivel1996",
        },
      }),
    });

    if (!response.ok) {
      throw new Error("LeetCode API request failed");
    }

    const result = await response.json();

    if (result.errors || !result.data?.matchedUser) {
      return res.status(404).json({
        message: "LeetCode profile not found",
      });
    }

    res.json(result.data.matchedUser);
  } catch (error) {
    console.error("LeetCode API Error:", error.message);
    res.status(500).json({
      message: "Unable to fetch LeetCode information",
    });
  }
});

// LeetCode Recent Accepted Problems API
app.get("/api/leetcode/recent", async (req, res) => {
  try {
    const response = await fetch("https://leetcode.com/graphql/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Referer": "https://leetcode.com/",
        "User-Agent": "Mozilla/5.0",
      },
      body: JSON.stringify({
        query: `
          query recentAcSubmissions($username: String!) {
            recentAcSubmissionList(username: $username, limit: 20) {
              title
              titleSlug
              timestamp
            }
          }
        `,
        variables: {
          username: "udhayavadivel1996",
        },
      }),
    });

    if (!response.ok) {
      throw new Error("LeetCode recent submissions request failed");
    }

    const result = await response.json();

    if (result.errors) {
      console.error("LeetCode GraphQL errors:", result.errors);
      return res.status(502).json({
        message: "Unable to retrieve recent accepted problems",
      });
    }

    res.json(result.data?.recentAcSubmissionList || []);
  } catch (error) {
    console.error("Recent LeetCode API Error:", error.message);
    res.status(500).json({
      message: "Unable to fetch recent LeetCode problems",
    });
  }
});

// Start server (no MongoDB required)
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Portfolio Backend running on port ${PORT}`);
});
