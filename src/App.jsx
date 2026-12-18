
import { useEffect, useState } from "react";
import "./App.css";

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
          <span className="brand-flower">🌷</span>
          <h2>Petal Days</h2>
          <p>little steps, lovely days</p>
        </div>

        <div className="sidebar-decoration">୨୧ ─────── ୨୧</div>

        <nav className="navigation">
          <a href="#dashboard" className="active">♡ Dashboard</a>
          <a href="#habits">🌸 My Habits</a>
          <a href="#weekly">🎀 Weekly Progress</a>
        </nav>

        <div className="sidebar-bottom">
          <span>🌹</span>
          <p>Bloom at your own pace.</p>
          <small>made with love ♡</small>
        </div>
      </aside>

      <main className="main-content" id="dashboard">
        <header className="top-header">
          <div>
            <p className="eyebrow">YOUR LITTLE CORNER OF THE WORLD</p>
            <h1>Hello, lovely! <span>♡</span></h1>
            <p className="subtitle">
              A fresh day to grow into your best self.
            </p>
          </div>
          <div className="header-flower">🌸 🎀 🌷</div>
        </header>

        <section className="quote-card">
          <span className="quote-flower">🌹</span>
          <div>
            <p className="quote">
              "Little by little, day by day, beautiful things grow."
            </p>
            <small>YOUR DAILY REMINDER ♡</small>
          </div>
          <span className="quote-bow">୨୧</span>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <span>🌷</span>
            <p>Today's habits</p>
            <h2>{totalHabits}</h2>
          </div>

          <div className="stat-card">
            <span>🎀</span>
            <p>Completed today</p>
            <h2>{completedToday}</h2>
          </div>

          <div className="stat-card">
            <span>🌸</span>
            <p>Daily progress</p>
            <h2>{progress}%</h2>
          </div>
        </section>

        <section className="content-card">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A LITTLE PROGRESS EVERY DAY</p>
              <h2>Today's Progress 🌸</h2>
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
              ? "Add your first habit and start blooming! ♡"
              : completedToday === totalHabits
                ? "Everything is done! You're blooming beautifully! 🌷"
                : "Every little effort counts. Keep going! 🎀"}
          </p>
        </section>

        <section className="content-card" id="weekly">
          <div className="section-heading">
            <div>
              <p className="eyebrow">YOUR WEEK AT A GLANCE</p>
              <h2>Weekly Calendar 🎀</h2>
            </div>
            <span className="small-flower">✿</span>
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
                    {count > 0 ? "🌸" : "♡"}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        <section className="content-card" id="habits">
          <div className="section-heading">
            <div>
              <p className="eyebrow">YOUR DAILY LITTLE RITUALS</p>
              <h2>My Habits 🌷</h2>
            </div>
            <span className="small-flower">୨୧</span>
          </div>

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
                <span>🌸</span>
                <h3>Your garden is waiting!</h3>
                <p>Add your first habit to begin your journey.</p>
              </div>
            ) : (
              habits.map((habit) => {
                const completed = isCompleted(habit);

                return (
                  <div className="habit-item" key={habit.id}>
                    <div className="habit-info">
                      <span className="habit-icon">
                        {completed ? "🌷" : "🌸"}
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
                        {completed ? "✓ Done" : "♡ Mark Done"}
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
          Made with ♡ and a little bit of magic 🎀
        </footer>
      </main>
    </div>
  );
}

export default App;