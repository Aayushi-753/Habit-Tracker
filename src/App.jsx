
import { useEffect, useState } from "react";
import "./App.css";

const Icon = ({ children, size = 18, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.1"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`ui-icon ${className}`}
    aria-hidden="true"
  >
    {children}
  </svg>
);

const Icons = {
  Sparkles: (props) => (
    <Icon {...props}>
      <path
        d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"
        fill="#ffd6e7"
      />
      <circle cx="19" cy="5" r="1.5" fill="#ff9ebb" stroke="none" />
      <circle cx="5" cy="19" r="1" fill="#ff9ebb" stroke="none" />
    </Icon>
  ),
  Dashboard: (props) => (
    <Icon {...props}>
      <rect width="7" height="9" x="3" y="3" rx="2" fill="#ffd6e7" />
      <rect width="7" height="5" x="14" y="3" rx="2" fill="#ffeaf2" />
      <rect width="7" height="9" x="14" y="12" rx="2" fill="#ffd6e7" />
      <rect width="7" height="5" x="3" y="16" rx="2" fill="#ffeaf2" />
    </Icon>
  ),
  CheckCircle: (props) => (
    <Icon {...props}>
      <circle cx="12" cy="12" r="10" fill="#ffd6e7" />
      <path d="m9 12 2 2 4-4" />
    </Icon>
  ),
  Circle: (props) => (
    <Icon {...props}>
      <circle cx="12" cy="12" r="9.5" fill="#fff5f8" />
    </Icon>
  ),
  Calendar: (props) => (
    <Icon {...props}>
      <rect width="18" height="17" x="3" y="4" rx="3" fill="#ffeaf2" />
      <path d="M3 10h18" />
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <circle cx="8.5" cy="14.5" r="1.2" fill="#d96b98" stroke="none" />
      <circle cx="12" cy="14.5" r="1.2" fill="#d96b98" stroke="none" />
      <circle cx="15.5" cy="14.5" r="1.2" fill="#d96b98" stroke="none" />
    </Icon>
  ),
  ListChecks: (props) => (
    <Icon {...props}>
      <rect x="2.5" y="4" width="5" height="5" rx="1.5" fill="#ffd6e7" />
      <rect x="2.5" y="13" width="5" height="5" rx="1.5" fill="#ffd6e7" />
      <path d="M11 6.5h9" />
      <path d="M11 15.5h9" />
    </Icon>
  ),
  TrendingUp: (props) => (
    <Icon {...props}>
      <path
        d="M12 2.5l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 16.8l-5.6 2.9 1.1-6.2L3 9.1l6.2-.9z"
        fill="#ffd6e7"
      />
    </Icon>
  ),
  Heart: (props) => (
    <Icon {...props}>
      <path
        d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"
        fill="#ffd6e7"
      />
    </Icon>
  ),
};

function getToday() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getWeekDates() {
  const today = new Date();
  const monday = new Date(today);
  const day = today.getDay();
  monday.setDate(today.getDate() - (day === 0 ? 6 : day - 1));

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const dayNumber = String(date.getDate()).padStart(2, "0");

    return {
      key: `${year}-${month}-${dayNumber}`,
      name: date.toLocaleDateString("en-US", { weekday: "short" }),
      number: date.getDate(),
    };
  });
}

function App() {
  const [habits, setHabits] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("habits")) || [];

      return saved.map((habit) => ({
        ...habit,
        completedDates: Array.isArray(habit.completedDates)
          ? habit.completedDates
          : habit.completed
            ? [getToday()]
            : [],
      }));
    } catch {
      return [];
    }
  });

  const [newHabit, setNewHabit] = useState("");

  const today = getToday();
  const weekDates = getWeekDates();

  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  const isCompleted = (habit, date = today) =>
    habit.completedDates.includes(date);

  const completedToday = habits.filter((habit) =>
    isCompleted(habit)
  ).length;

  const totalHabits = habits.length;

  const progress =
    totalHabits === 0
      ? 0
      : Math.round((completedToday / totalHabits) * 100);

  // Different analytics: All-time completions, 14-day consistency, and Longest Streak
  const totalCompletions = habits.reduce(
    (sum, h) => sum + h.completedDates.length,
    0
  );

  const consistency14Days = (() => {
    if (totalHabits === 0) return 0;
    let activeDays = 0;
    const cursor = new Date();
    for (let i = 0; i < 14; i++) {
      const y = cursor.getFullYear();
      const m = String(cursor.getMonth() + 1).padStart(2, "0");
      const d = String(cursor.getDate()).padStart(2, "0");
      const key = `${y}-${m}-${d}`;
      if (habits.some((h) => isCompleted(h, key))) {
        activeDays++;
      }
      cursor.setDate(cursor.getDate() - 1);
    }
    return Math.round((activeDays / 14) * 100);
  })();

  const longestStreak = (() => {
    if (totalHabits === 0) return 0;
    const allDates = Array.from(
      new Set(habits.flatMap((h) => h.completedDates))
    ).sort();
    if (allDates.length === 0) return 0;

    let best = 1;
    let run = 1;
    for (let i = 1; i < allDates.length; i++) {
      const prev = new Date(allDates[i - 1] + "T00:00:00");
      const curr = new Date(allDates[i] + "T00:00:00");
      const diffDays = Math.round((curr - prev) / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        run++;
        if (run > best) best = run;
      } else {
        run = 1;
      }
    }
    return best;
  })();

  const pendingToday = habits.filter((h) => !isCompleted(h));

  function addHabit(e) {
    e.preventDefault();

    if (!newHabit.trim()) return;

    const habit = {
      id: Date.now(),
      name: newHabit.trim(),
      completedDates: [],
    };

    setHabits((previous) => [...previous, habit]);
    setNewHabit("");
  }

  function toggleHabit(id) {
    setHabits((previous) =>
      previous.map((habit) => {
        if (habit.id !== id) return habit;

        const completed = isCompleted(habit);

        return {
          ...habit,
          completedDates: completed
            ? habit.completedDates.filter((date) => date !== today)
            : [...habit.completedDates, today],
        };
      })
    );
  }

  function deleteHabit(id) {
    setHabits((previous) =>
      previous.filter((habit) => habit.id !== id)
    );
  }

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon"><Icons.Sparkles size={24} /></span>
          <h2>Daily Habits</h2>
          <p>consistent steps, better days</p>
        </div>

        <div className="sidebar-decoration" />

        <nav className="navigation">
          <a href="#dashboard" className="active">
            <Icons.Dashboard size={16} /> Dashboard
          </a>
          <a href="#habits">
            <Icons.CheckCircle size={16} /> My Habits
          </a>
          <a href="#weekly">
            <Icons.Calendar size={16} /> Weekly Progress
          </a>
          <a href="#analytics">
            <Icons.TrendingUp size={16} /> Analytics
          </a>
        </nav>

        <div className="sidebar-bottom">
          <p>Progress at your own pace.</p>
          <small>stay consistent</small>
        </div>
      </aside>

      <main className="main-content" id="dashboard">
        <header className="top-header">
          <div>
            <p className="eyebrow">DAILY OVERVIEW</p>
            <h1>Welcome back</h1>
            <p className="subtitle">
              A fresh day to build lasting habits.
            </p>
          </div>
        </header>

        <section className="quote-card">
          <span className="quote-icon"><Icons.Sparkles size={20} /></span>
          <div>
            <p className="quote">
              "Small daily improvements over time lead to stunning results."
            </p>
            <small>DAILY REMINDER</small>
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <span className="stat-icon"><Icons.ListChecks size={20} /></span>
            <p>Today's habits</p>
            <h2>{totalHabits}</h2>
          </div>

          <div className="stat-card">
            <span className="stat-icon"><Icons.CheckCircle size={20} /></span>
            <p>Completed today</p>
            <h2>{completedToday}</h2>
          </div>

          <div className="stat-card">
            <span className="stat-icon"><Icons.TrendingUp size={20} /></span>
            <p>Daily progress</p>
            <h2>{progress}%</h2>
          </div>
        </section>

        <section className="content-card">
          <div className="section-heading">
            <div>
              <p className="eyebrow">CONSISTENCY</p>
              <h2>Today's Progress</h2>
            </div>
            <span className="percentage">{progress}%</span>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p className="progress-message">
            {totalHabits === 0
              ? "Add your first habit to get started."
              : completedToday === totalHabits
                ? "All habits completed for today. Great work!"
                : "Every step counts. Keep going."}
          </p>
        </section>

        <section className="content-card" id="weekly">
          <div className="section-heading">
            <div>
              <p className="eyebrow">YOUR WEEK AT A GLANCE</p>
              <h2>Weekly Calendar</h2>
            </div>
          </div>

          <div className="week-grid">
            {weekDates.map((date) => {
              const count = habits.filter((habit) =>
                isCompleted(habit, date.key)
              ).length;

              const isToday = date.key === today;

              return (
                <div
                  className={`day-card ${isToday ? "today" : ""}`}
                  key={date.key}
                >
                  <span>{date.name}</span>
                  <strong>{date.number}</strong>
                  <small>
                    {count}/{totalHabits}
                  </small>
                  <span className="day-flower">
                    {count > 0 ? <Icons.CheckCircle size={14} /> : <Icons.Circle size={14} />}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        <section className="content-card" id="analytics">
          <div className="section-heading">
            <div>
              <p className="eyebrow">INSIGHTS</p>
              <h2>Habit Analytics</h2>
            </div>
            <span className="percentage">{consistency14Days}% 14d</span>
          </div>

          <div className="analytics-summary">
            <div className="analytics-metric">
              <span>Longest Streak</span>
              <strong>{longestStreak} {longestStreak === 1 ? "day" : "days"}</strong>
            </div>
            <div className="analytics-metric">
              <span>Total Check-ins</span>
              <strong>{totalCompletions}</strong>
            </div>
            <div className="analytics-metric">
              <span>14-Day Consistency</span>
              <strong>{consistency14Days}%</strong>
            </div>
          </div>

          {habits.length > 0 && (
            <div className="habit-breakdown">
              <p className="breakdown-title">This Week by Habit</p>
              {habits.map((habit) => {
                const weekDone = weekDates.filter((d) =>
                  isCompleted(habit, d.key)
                ).length;
                const pct = Math.round((weekDone / 7) * 100);
                return (
                  <div className="breakdown-row" key={habit.id}>
                    <div className="breakdown-meta">
                      <span>{habit.name}</span>
                      <small>{weekDone}/7 days ({pct}%)</small>
                    </div>
                    <div className="breakdown-track">
                      <div
                        className="breakdown-fill"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section className="content-card" id="habits">
          <div className="section-heading">
            <div>
              <p className="eyebrow">DAILY CHECK-IN</p>
              <h2>My Habits</h2>
            </div>
            {habits.length > 0 && (
              <span className="checkin-badge">
                {pendingToday.length === 0
                  ? "All checked in today"
                  : `${pendingToday.length} waiting today`}
              </span>
            )}
          </div>

          {pendingToday.length > 0 && (
            <div className="daily-checkin-banner">
              <p className="checkin-prompt">
                Did you complete these today?
              </p>
              <div className="checkin-list">
                {pendingToday.map((habit) => (
                  <div className="checkin-item" key={habit.id}>
                    <span>{habit.name}</span>
                    <button
                      type="button"
                      className="checkin-yes-btn"
                      onClick={() => toggleHabit(habit.id)}
                    >
                      ✓ Yes, done
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <form className="add-habit-form" onSubmit={addHabit}>
            <input
              type="text"
              placeholder="Add a new habit..."
              value={newHabit}
              onChange={(e) => setNewHabit(e.target.value)}
            />
            <button type="submit">+ Add Habit</button>
          </form>

          <div className="habit-list">
            {habits.length === 0 ? (
              <div className="empty-state">
                <span className="empty-icon"><Icons.Sparkles size={28} /></span>
                <h3>No habits yet</h3>
                <p>Add your first habit to begin tracking your progress.</p>
              </div>
            ) : (
              habits.map((habit) => {
                const completed = isCompleted(habit);

                return (
                  <div className="habit-item" key={habit.id}>
                    <div className="habit-info">
                      <span className="habit-icon">
                        {completed ? <Icons.CheckCircle size={18} /> : <Icons.Circle size={18} />}
                      </span>
                      <span className={completed ? "done-text" : ""}>
                        {habit.name}
                      </span>
                    </div>

                    <div className="habit-actions">
                      <button
                        className={`complete-btn ${completed ? "completed" : ""}`}
                        onClick={() => toggleHabit(habit.id)}
                      >
                        {completed ? "✓ Done" : "Mark Done"}
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => deleteHabit(habit.id)}
                        aria-label={`Delete ${habit.name}`}
                      >
                        ×
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>

        <footer className="footer">
          Daily Habits · Stay consistent
        </footer>
      </main>
    </div>
  );
}

export default App;