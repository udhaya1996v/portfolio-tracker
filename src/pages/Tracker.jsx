import { useState, useEffect } from "react";

function getDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function Tracker() {
  const target = 300;
  const dailyGoal = 3;

  const [problems, setProblems] = useState(() => {
    const savedProblems = localStorage.getItem("dsaProblems");
    return savedProblems ? JSON.parse(savedProblems) : [];
  });
  const [title, setTitle] = useState("");
  const [topic, setTopic] = useState("Java - Variables & Data Types");
  const [language, setLanguage] = useState("Java");
  const [difficulty, setDifficulty] = useState("Easy");
  const [message, setMessage] = useState("");
  const [filterLanguage, setFilterLanguage] = useState("All");
  const [filterDifficulty, setFilterDifficulty] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  useEffect(() => {
    localStorage.setItem("dsaProblems", JSON.stringify(problems));
  }, [problems]);

  const addProblem = () => {
    if (!title.trim()) {
      setMessage("Please enter a problem name.");
      return;
    }

    const newProblem = {
      id: Date.now(),
      title: title.trim(),
      topic,
      language,
      difficulty,
      solved: false,
    };

    setProblems((prev) => [...prev, newProblem]);
    setTitle("");
    setLanguage("Java");
    setTopic(topicGroups.Java[0]);
    setDifficulty("Easy");
    setMessage("Problem added successfully!");
  };

  const toggleSolved = (id) => {
    const today = getDateKey(new Date());

    setProblems((prev) =>
      prev.map((problem) =>
        problem.id === id
          ? {
              ...problem,
              solved: !problem.solved,
              solvedDate: !problem.solved ? today : null,
            }
          : problem,
      ),
    );
  };

  const deleteProblem = (id) => {
    setProblems((prev) => prev.filter((problem) => problem.id !== id));
  };

  // Overall statistics
  const totalProblems = problems.length;
  const totalSolved = problems.filter((p) => p.solved).length;
  const remaining = totalProblems - totalSolved;
  const filteredProblems = problems.filter((problem) => {
    const languageMatch =
      filterLanguage === "All" || problem.language === filterLanguage;

    const difficultyMatch =
      filterDifficulty === "All" || problem.difficulty === filterDifficulty;

    const statusMatch =
      filterStatus === "All" ||
      (filterStatus === "Solved" && problem.solved) ||
      (filterStatus === "Not Solved" && !problem.solved);

    return languageMatch && difficultyMatch && statusMatch;
  });
  const progress =
    totalProblems === 0 ? 0 : Math.round((totalSolved / totalProblems) * 100);

  // Target progress
  const targetProgress = Math.min(
    Math.round((totalSolved / target) * 100),
    100,
  );

  // Get unique dates on which problems were solved
  const solvedDates = [
    ...new Set(
      problems.filter((p) => p.solved && p.solvedDate).map((p) => p.solvedDate),
    ),
  ].sort();

  const solvedDateSet = new Set(solvedDates);

  // Calculate current streak
  const today = new Date();
  const todayKey = getDateKey(today);
  const todaySolved = problems.filter(
    (p) => p.solved && p.solvedDate === todayKey,
  ).length;

  const dailyProgress = Math.min(
    Math.round((todaySolved / dailyGoal) * 100),
    100,
  );

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  let streakDate = solvedDateSet.has(todayKey) ? today : yesterday;
  let currentStreak = 0;

  while (solvedDateSet.has(getDateKey(streakDate))) {
    currentStreak++;
    streakDate.setDate(streakDate.getDate() - 1);
  }

  // Calculate longest streak
  let longestStreak = 0;
  let currentRun = 0;
  let previousDate = null;

  solvedDates.forEach((dateString) => {
    const currentDate = new Date(`${dateString}T00:00:00`);

    if (previousDate) {
      const nextDate = new Date(previousDate);
      nextDate.setDate(nextDate.getDate() + 1);

      if (getDateKey(currentDate) === getDateKey(nextDate)) {
        currentRun++;
      } else {
        currentRun = 1;
      }
    } else {
      currentRun = 1;
    }

    longestStreak = Math.max(longestStreak, currentRun);
    previousDate = currentDate;
  });

  // Last 7 days of activity
  const dailyActivity = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));

    const dateKey = getDateKey(date);

    const count = problems.filter(
      (p) => p.solved && p.solvedDate === dateKey,
    ).length;

    return {
      key: dateKey,
      day: date.toLocaleDateString("en-US", {
        weekday: "short",
      }),
      date: date.getDate(),
      count,
    };
  });

  const heatmapStart = new Date();
  heatmapStart.setDate(heatmapStart.getDate() - 364);
  heatmapStart.setDate(heatmapStart.getDate() - heatmapStart.getDay());

  const heatmapDays = Array.from({ length: 371 }, (_, index) => {
    const date = new Date(heatmapStart);
    date.setDate(heatmapStart.getDate() + index);

    const dateKey = getDateKey(date);

    const count = problems.filter(
      (p) => p.solved && p.solvedDate === dateKey,
    ).length;

    return {
      key: dateKey,
      count,
      date: date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
      color:
        count === 0
          ? "bg-gray-100"
          : count === 1
            ? "bg-green-200"
            : count === 2
              ? "bg-green-400"
              : "bg-green-600",
    };
  });
  // Difficulty analytics
  const difficultyStats = [
    {
      name: "Easy",
      count: problems.filter((p) => p.solved && p.difficulty === "Easy").length,
      color: "bg-green-500",
      text: "text-green-600",
      light: "bg-green-50",
    },
    {
      name: "Medium",
      count: problems.filter((p) => p.solved && p.difficulty === "Medium")
        .length,
      color: "bg-yellow-500",
      text: "text-yellow-600",
      light: "bg-yellow-50",
    },
    {
      name: "Hard",
      count: problems.filter((p) => p.solved && p.difficulty === "Hard").length,
      color: "bg-red-500",
      text: "text-red-600",
      light: "bg-red-50",
    },
  ];

  // Topic-wise analytics
  const topicGroups = {
    Java: [
      "Java - Variables & Data Types",
      "Java - Operators",
      "Java - Conditions",
      "Java - Looping",
      "Java - Pattern Programs",
      "Java - Arrays",
      "Java - Strings",
      "Java - Methods",
      "Java - OOPs",
      "Java - Collections",
    ],

    JavaScript: [
      "JS - Variables & Data Types",
      "JS - Operators",
      "JS - Conditions",
      "JS - Loops",
      "JS - Functions",
      "JS - Arrays",
      "JS - Objects",
      "JS - Strings",
      "JS - DOM Manipulation",
      "JS - Events",
      "JS - Promises & Async/Await",
      "JS - ES6 Features",
    ],

    Python: [
      "Python - Variables & Data Types",
      "Python - Operators",
      "Python - Conditions",
      "Python - Loops",
      "Python - Pattern Programs",
      "Python - Functions",
      "Python - Lists & Tuples",
      "Python - Dictionaries & Sets",
      "Python - Strings",
      "Python - OOPs",
      "Python - File Handling",
    ],

    DSA: [
      "DSA - Arrays",
      "DSA - Strings",
      "DSA - Recursion",
      "DSA - Sorting",
      "DSA - Searching",
      "DSA - Linked List",
      "DSA - Stack",
      "DSA - Queue",
      "DSA - Dynamic Programming",
    ],
  };

  const topics = Object.values(topicGroups).flat();
  const selectedTopics = topicGroups[language];
  const topicStats = topics.map((item) => ({
    name: item,
    count: problems.filter((p) => p.solved && p.topic === item).length,
  }));

  const difficultyStyle = {
    Easy: "bg-green-100 text-green-700",
    Medium: "bg-yellow-100 text-yellow-700",
    Hard: "bg-red-100 text-red-700",
  };

  const stats = [
    {
      title: "Total Problems",
      value: totalProblems,
      icon: "📚",
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Solved",
      value: totalSolved,
      icon: "✅",
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Remaining",
      value: remaining,
      icon: "⏳",
      color: "bg-orange-50 text-orange-600",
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
          <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            My Learning Journey
          </span>

          <h2 className="text-4xl font-bold text-gray-900 mb-5">
            DSA & Coding Tracker
          </h2>

          <div className="w-20 h-1 bg-blue-600 rounded-full mx-auto"></div>

          <p className="text-gray-600 mt-6 max-w-2xl mx-auto">
            Track your coding practice, solve problems and monitor your progress
            every day.
          </p>
        </div>

        {/* Main Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="bg-white p-7 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 font-medium mb-2">{stat.title}</p>
                  <h3 className="text-4xl font-bold text-gray-900">
                    {stat.value}
                  </h3>
                </div>

                <div
                  className={`${stat.color} w-14 h-14 rounded-xl flex items-center justify-center text-2xl`}
                >
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Overall Progress */}
        <div className="bg-white p-7 rounded-2xl shadow-sm border border-gray-100 mb-10">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="text-xl font-bold text-gray-900">
                Overall Progress
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Progress based on problems added to your tracker.
              </p>
            </div>

            <span className="text-2xl font-bold text-blue-600">
              {progress}%
            </span>
          </div>

          <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full transition-all duration-700"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          <p className="text-sm text-gray-500 mt-3">
            {totalSolved} out of {totalProblems} problems solved
          </p>
        </div>

        {/* 300 Problem Target */}
        <div className="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl p-8 text-white shadow-lg mb-10">
          <div className="flex flex-col md:flex-row justify-between gap-5 mb-6">
            <div>
              <p className="text-blue-100 font-medium">MY DSA CHALLENGE</p>
              <h3 className="text-3xl font-bold mt-2">
                300 Problems Target 🎯
              </h3>
              <p className="text-blue-100 mt-2">
                Every problem brings you closer to your goal.
              </p>
            </div>

            <div className="text-left md:text-right">
              <p className="text-4xl font-bold">
                {totalSolved}/{target}
              </p>
              <p className="text-blue-100 text-sm mt-1">Problems completed</p>
            </div>
          </div>

          <div className="w-full bg-white/20 h-4 rounded-full overflow-hidden">
            <div
              className="bg-white h-full rounded-full transition-all duration-700"
              style={{ width: `${targetProgress}%` }}
            ></div>
          </div>

          <div className="flex justify-between mt-3 text-sm text-blue-100">
            <span>{targetProgress}% completed</span>
            <span>{Math.max(target - totalSolved, 0)} remaining</span>
          </div>
        </div>

        {/* Daily Coding Goal */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-10">
          <div className="flex justify-between items-center mb-5">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">
                Daily Coding Goal 🎯
              </h3>
              <p className="text-gray-500 mt-1">Solve 3 problems every day.</p>
            </div>

            <span className="text-2xl font-bold text-green-600">
              {todaySolved}/{dailyGoal}
            </span>
          </div>

          <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-green-500 rounded-full transition-all duration-700"
              style={{ width: `${dailyProgress}%` }}
            ></div>
          </div>

          <p className="text-sm text-gray-500 mt-3">
            {todaySolved >= dailyGoal
              ? "🎉 Daily goal completed! Excellent work!"
              : `${dailyGoal - todaySolved} more problems to reach today's goal.`}
          </p>
        </div>

        {/* Coding Streak */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3">
              <span className="text-4xl">🔥</span>
              <div>
                <p className="text-gray-500 font-medium">Current Streak</p>
                <h3 className="text-4xl font-bold text-orange-500">
                  {currentStreak} Days
                </h3>
              </div>
            </div>
            <p className="text-gray-500 text-sm mt-4">
              Keep solving problems on consecutive days!
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3">
              <span className="text-4xl">🏆</span>
              <div>
                <p className="text-gray-500 font-medium">Longest Streak</p>
                <h3 className="text-4xl font-bold text-blue-600">
                  {longestStreak} Days
                </h3>
              </div>
            </div>
            <p className="text-gray-500 text-sm mt-4">
              Your personal best coding streak.
            </p>
          </div>
        </div>

        {/* Daily Coding Activity */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-10">
          <h3 className="text-2xl font-bold text-gray-900">
            Daily Coding Activity 📅
          </h3>

          <p className="text-gray-500 mt-2 mb-7">
            Your solved problems during the last seven days.
          </p>

          <div className="grid grid-cols-7 gap-2 md:gap-4">
            {dailyActivity.map((day) => (
              <div key={day.key} className="text-center">
                <p className="text-xs md:text-sm text-gray-500 mb-3">
                  {day.day}
                </p>

                <div
                  className={`rounded-xl py-4 ${
                    day.count > 0
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-400"
                  }`}
                >
                  <p className="text-lg font-bold">{day.date}</p>
                  <p className="text-xs mt-1">{day.count} solved</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Difficulty Analytics */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-10">
          <div className="mb-7">
            <h3 className="text-2xl font-bold text-gray-900">
              Difficulty Analysis
            </h3>
            <p className="text-gray-500 mt-1">
              Number of solved problems by difficulty.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {difficultyStats.map((item) => (
              <div key={item.name} className={`${item.light} p-6 rounded-2xl`}>
                <p className={`${item.text} font-semibold`}>{item.name}</p>
                <h4 className="text-3xl font-bold text-gray-900 mt-2">
                  {item.count}
                </h4>
                <div className="w-full bg-white h-2 rounded-full mt-4 overflow-hidden">
                  <div
                    className={`${item.color} h-full rounded-full`}
                    style={{
                      width: `${totalSolved === 0 ? 0 : (item.count / totalSolved) * 100}%`,
                    }}
                  ></div>
                </div>
                <p className="text-xs text-gray-500 mt-2">Solved problems</p>
              </div>
            ))}
          </div>
        </div>

        {/* Topic Analytics */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-10">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            Topic-wise Progress
          </h3>
          <p className="text-gray-500 text-sm mb-8">
            Solved problems by topic.
          </p>

          <div className="flex items-end gap-3 h-64 overflow-x-auto pb-2">
            {selectedTopics.map((item) => {
              const count = problems.filter(
                (p) => p.solved && p.topic === item,
              ).length;

              const maxCount = Math.max(
                1,
                ...selectedTopics.map(
                  (t) =>
                    problems.filter((p) => p.solved && p.topic === t).length,
                ),
              );

              return (
                <div
                  key={item}
                  className="flex flex-col items-center justify-end h-full min-w-16 flex-1"
                >
                  <span className="text-sm font-semibold text-blue-600 mb-2">
                    {count}
                  </span>

                  <div
                    className="w-9 bg-blue-500 rounded-t-lg"
                    style={{
                      height: `${count === 0 ? 0 : (count / maxCount) * 75}%`,
                      minHeight: count > 0 ? "8px" : "0px",
                    }}
                  />

                  <span className="text-xs text-gray-600 mt-3 text-center">
                    {item
                      .replace("Java - ", "")
                      .replace("JS - ", "")
                      .replace("Python - ", "")
                      .replace("DSA - ", "")}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Add Problem */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-12">
          <div className="flex items-center gap-4 mb-7">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-2xl">
              ➕
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">
                Add New Problem
              </h3>
              <p className="text-sm text-gray-500">
                Add a problem to your practice list.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Problem Name
              </label>
              <input
                type="text"
                placeholder="Enter problem name"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  setMessage("");
                }}
                className="w-full border border-gray-200 p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Programming Language
              </label>
              <select
                value={language}
                onChange={(e) => {
                  const selectedLanguage = e.target.value;
                  setLanguage(selectedLanguage);
                  setTopic(topicGroups[selectedLanguage][0]);
                }}
                className="w-full border border-gray-200 p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Java</option>
                <option>JavaScript</option>
                <option>Python</option>
                <option>DSA</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Topic
              </label>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full border border-gray-200 p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              >
                {selectedTopics.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Difficulty
              </label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full border border-gray-200 p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </select>
            </div>
          </div>

          {message && (
            <p
              className={`mt-4 text-sm font-medium ${
                message.startsWith("Please") ? "text-red-600" : "text-green-600"
              }`}
            >
              {message}
            </p>
          )}

          <button
            onClick={addProblem}
            className="mt-6 bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
          >
            + Add Problem
          </button>
        </div>

        {/* Problem List */}
        <div>
          <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">My Problems</h3>
              <p className="text-gray-500 text-sm mt-1">
                Your personal coding practice list.
              </p>
            </div>

            <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
              {totalProblems} Problems
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            {/* Language Filter */}
            <select
              value={filterLanguage}
              onChange={(e) => setFilterLanguage(e.target.value)}
              className="w-full border border-gray-200 p-3 rounded-xl"
            >
              <option value="All">All Languages</option>
              <option value="Java">Java</option>
              <option value="JavaScript">JavaScript</option>
              <option value="Python">Python</option>
              <option value="DSA">DSA</option>
            </select>

            {/* Difficulty Filter */}
            <select
              value={filterDifficulty}
              onChange={(e) => setFilterDifficulty(e.target.value)}
              className="w-full border border-gray-200 p-3 rounded-xl"
            >
              <option value="All">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>

            {/* Status Filter */}
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full border border-gray-200 p-3 rounded-xl"
            >
              <option value="All">All Status</option>
              <option value="Solved">Solved</option>
              <option value="Not Solved">Not Solved</option>
            </select>
          </div>

          {problems.length === 0 ? (
            <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-12 text-center">
              <div className="text-5xl mb-4">📝</div>
              <h4 className="text-xl font-bold text-gray-800 mb-2">
                No problems added yet
              </h4>
              <p className="text-gray-500">
                Start your DSA journey by adding your first problem!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredProblems.map((problem) => (
                <div
                  key={problem.id}
                  className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition flex flex-col md:flex-row md:items-center justify-between gap-5"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center text-xl ${
                        problem.solved ? "bg-green-100" : "bg-blue-100"
                      }`}
                    >
                      {problem.solved ? "✓" : "💻"}
                    </div>

                    <div>
                      <h4
                        className={`font-bold text-lg ${
                          problem.solved
                            ? "line-through text-gray-400"
                            : "text-gray-900"
                        }`}
                      >
                        {problem.title}
                      </h4>

                      <div className="flex flex-wrap items-center gap-2 mt-2">
                        <span className="text-sm text-gray-500">
                          {problem.topic}
                        </span>
                        <span className="text-xs font-semibold bg-blue-50 text-blue-600 px-3 py-1 rounded-full">
                          {problem.language}
                        </span>
                        <span className="text-gray-300">•</span>

                        <span
                          className={`text-xs font-semibold px-3 py-1 rounded-full ${
                            difficultyStyle[problem.difficulty] ||
                            "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {problem.difficulty}
                        </span>

                        {problem.solved && (
                          <span className="text-xs font-semibold text-green-600">
                            Completed
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => toggleSolved(problem.id)}
                      className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition ${
                        problem.solved
                          ? "bg-gray-100 text-gray-700 hover:bg-gray-200"
                          : "bg-green-600 text-white hover:bg-green-700"
                      }`}
                    >
                      {problem.solved ? "Undo" : "✓ Solved"}
                    </button>

                    <button
                      onClick={() => deleteProblem(problem.id)}
                      className="bg-red-50 text-red-600 px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-red-100 transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Tracker;
