"use client";

import { useState } from "react";

const tasks = [
  { icon: "📱", title: "Social Media Demo", category: "Social", reward: "৳10" },
  { icon: "📝", title: "Writing Demo Task", category: "Writing", reward: "৳20" },
  { icon: "🔍", title: "Research Demo Task", category: "Research", reward: "৳15" },
];

type Tab = "Home" | "Tasks" | "Wallet" | "Profile";

function TaskList() {
  return (
    <div className="task-list">
      {tasks.map((task) => (
        <article className="task" key={task.title}>
          <div className="task-icon">{task.icon}</div>
          <div className="task-info">
            <h3>{task.title}</h3>
            <p>Explore this sample task.</p>
            <span className="category">{task.category}</span>
          </div>
          <div className="reward">
            {task.reward}
            <small>Demo reward</small>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function Home() {
  const [tab, setTab] = useState<Tab>("Home");

  return (
    <main className="app">
      <header className="topbar">
        <div className="brand">
          <span className="logo">T</span>
          TaskPay<span className="purple-text">BD</span>
        </div>
        <span className="demo-badge">DEMO VERSION</span>
      </header>

      <div className="container">
        {tab === "Home" && (
          <>
            <section className="welcome">
              <div>
                <p className="eyebrow">WELCOME TO TASKPAY BD</p>
                <h1>Earn by completing tasks.</h1>
                <p className="muted">Your task management dashboard.</p>
              </div>
              <span className="rocket">🚀</span>
            </section>

            <section className="balance">
              <p>Demo Wallet Balance</p>
              <h2>৳0.00</h2>
              <small>Preview only · No real money</small>
              <div className="actions">
                <button onClick={() => setTab("Wallet")}>My Wallet</button>
                <button className="light-btn" onClick={() => setTab("Tasks")}>
                  Explore Tasks
                </button>
              </div>
            </section>

            <section className="stats">
              <div className="stat">
                <span>📋</span>
                <p>Total Tasks</p>
                <h3>0</h3>
              </div>
              <div className="stat">
                <span>✅</span>
                <p>Completed</p>
                <h3>0</h3>
              </div>
              <div className="stat">
                <span>⏳</span>
                <p>Pending</p>
                <h3>0</h3>
              </div>
            </section>

            <section className="section">
              <div className="section-heading">
                <div>
                  <h2>Available Tasks</h2>
                  <p className="muted">Explore sample tasks</p>
                </div>
                <button className="link-btn" onClick={() => setTab("Tasks")}>
                  View all →
                </button>
              </div>
              <TaskList />
            </section>
          </>
        )}

        {tab === "Tasks" && (
          <section className="section page-section">
            <h1>Available Tasks</h1>
            <p className="muted">These are sample tasks for preview only.</p>
            <TaskList />
          </section>
        )}

        {tab === "Wallet" && (
          <section className="section page-section">
            <h1>My Wallet</h1>
            <div className="balance wallet-balance">
              <p>Demo Wallet Balance</p>
              <h2>৳0.00</h2>
              <small>No real transactions are enabled.</small>
            </div>
            <div className="panel">
              <h3>Transaction History</h3>
              <p className="muted">No demo transactions yet.</p>
            </div>
          </section>
        )}

        {tab === "Profile" && (
          <section className="section page-section">
            <h1>My Profile</h1>
            <div className="panel profile">
              <div className="avatar">U</div>
              <h2>Demo User</h2>
              <p className="muted">user@example.com</p>
              <span className="demo-badge">Demo Account</span>
            </div>
            <div className="panel">
              <h3>Account Information</h3>
              <p className="muted">
                Authentication will be connected later.
              </p>
            </div>
          </section>
        )}
      </div>

      <nav className="bottom-nav">
        {(["Home", "Tasks", "Wallet", "Profile"] as Tab[]).map((item) => (
          <button
            key={item}
            className={tab === item ? "nav-item active" : "nav-item"}
            onClick={() => setTab(item)}
          >
            <span>
              {item === "Home"
                ? "⌂"
                : item === "Tasks"
                  ? "▤"
                  : item === "Wallet"
                    ? "৳"
                    : "♙"}
            </span>
            <small>{item}</small>
          </button>
        ))}
      </nav>

      <footer className="footer">
        © {new Date().getFullYear()} TaskPay BD · Demo Preview
      </footer>

      <style jsx>{`
        .app {
          min-height: 100vh;
          background: #f5f6fb;
          color: #20213a;
          padding-bottom: 100px;
        }

        .topbar {
          height: 70px;
          background: white;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 5%;
          border-bottom: 1px solid #eee;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 21px;
          font-weight: 800;
        }

        .logo {
          background: #6558e9;
          color: white;
          padding: 8px 12px;
          border-radius: 11px;
        }

        .purple-text {
          color: #6558e9;
        }

        .demo-badge {
          background: #efedff;
          color: #6558e9;
          padding: 7px 10px;
          border-radius: 20px;
          font-size: 10px;
          font-weight: 800;
        }

        .container {
          max-width: 1050px;
          margin: auto;
          padding: 30px 20px;
        }

        .welcome {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 25px;
        }

        .eyebrow {
          color: #6558e9;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1px;
          margin-bottom: 10px;
        }

        h1 {
          font-size: 27px;
          font-weight: 800;
        }

        .muted {
          color: #85869a;
          font-size: 13px;
          margin-top: 7px;
        }

        .rocket {
          font-size: 45px;
        }

        .balance {
          background: linear-gradient(120deg, #5145d8, #8373fa);
          color: white;
          border-radius: 20px;
          padding: 27px;
        }

        .balance h2 {
          font-size: 38px;
          margin: 9px 0;
        }

        .balance small {
          opacity: 0.8;
        }

        .actions {
          display: flex;
          gap: 10px;
          margin-top: 22px;
          flex-wrap: wrap;
        }

        button {
          cursor: pointer;
          font: inherit;
        }

        .actions button {
          background: white;
          color: #5145d8;
          border: 0;
          padding: 11px 17px;
          border-radius: 10px;
          font-weight: 700;
        }

        .actions .light-btn {
          background: #ffffff25;
          color: white;
          border: 1px solid #ffffff70;
        }

        .stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 14px;
          margin: 22px 0 32px;
        }

        .stat,
        .panel {
          background: white;
          border: 1px solid #eceef5;
          border-radius: 15px;
          padding: 18px;
        }

        .stat span {
          font-size: 22px;
        }

        .stat p {
          color: #85869a;
          font-size: 12px;
          margin-top: 10px;
        }

        .stat h3 {
          font-size: 23px;
          margin-top: 5px;
        }

        .section {
          margin-top: 25px;
        }

        .section-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
        }

        .section-heading h2 {
          font-size: 19px;
        }

        .link-btn {
          background: none;
          border: 0;
          color: #6558e9;
          font-weight: 700;
          font-size: 12px;
        }

        :global(.task-list) {
          display: grid;
          gap: 12px;
          margin-top: 20px;
        }

        :global(.task) {
          background: white;
          border: 1px solid #eceef5;
          border-radius: 15px;
          padding: 16px;
          display: flex;
          align-items: center;
          gap: 13px;
        }

        :global(.task-icon) {
          width: 45px;
          height: 45px;
          background: #f0efff;
          border-radius: 12px;
          display: grid;
          place-items: center;
          font-size: 21px;
        }

        :global(.task-info) {
          flex: 1;
          min-width: 0;
        }

        :global(.task-info h3) {
          font-size: 13px;
        }

        :global(.task-info p) {
          color: #85869a;
          font-size: 11px;
          margin: 5px 0;
        }

        :global(.category) {
          color: #6558e9;
          font-size: 10px;
        }

        :global(.reward) {
          color: #159b60;
          font-weight: 800;
          font-size: 15px;
          text-align: right;
        }

        :global(.reward small) {
          display: block;
          color: #999;
          font-size: 9px;
          font-weight: 400;
        }

        .page-section {
          min-height: 55vh;
        }

        .wallet-balance {
          margin-top: 20px;
        }

        .panel {
          margin-top: 16px;
        }

        .panel p {
          margin-top: 10px;
        }

        .profile {
          text-align: center;
          padding: 30px;
        }

        .avatar {
          background: #6558e9;
          color: white;
          border-radius: 50%;
          width: 65px;
          height: 65px;
          display: grid;
          place-items: center;
          font-size: 25px;
          margin: 0 auto 12px;
        }

        .profile h2 {
          margin-bottom: 6px;
        }

        .bottom-nav {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 5;
          display: flex;
          justify-content: space-around;
          background: white;
          border-top: 1px solid #eceef5;
          padding: 10px 5px calc(10px + env(safe-area-inset-bottom));
        }

        .nav-item {
          background: none;
          border: 0;
          color: #9292a3;
          display: grid;
          justify-items: center;
          gap: 4px;
          min-width: 60px;
        }

        .nav-item span {
          font-size: 22px;
        }

        .nav-item small {
          font-size: 10px;
        }

        .nav-item.active {
          color: #6558e9;
          font-weight: 800;
        }

        .footer {
          text-align: center;
          color: #999;
          font-size: 11px;
          padding: 20px;
        }

        @media (max-width: 600px) {
          .container {
            padding: 22px 14px;
          }

          .topbar {
            padding: 0 14px;
          }

          h1 {
            font-size: 22px;
          }

          .rocket {
            font-size: 34px;
          }

          .stats {
            gap: 8px;
          }

          .stat {
            padding: 12px;
          }

          .stat p {
            font-size: 10px;
          }

          :global(.task) {
            padding: 12px;
            gap: 9px;
          }

          :global(.task-info h3) {
            font-size: 12px;
          }
        }
      `}</style>
    </main>
  );
      }

