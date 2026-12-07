
export default function Home() {
  return (
    <main className="page">
      <section className="hero">
        <div className="brand-mark">T</div>
        <p className="eyebrow">TASKPAY BD</p>
        <h1>কাজ করুন, দক্ষতা বাড়ান</h1>
        <p className="intro">
          TaskPay BD-এর মাধ্যমে অনলাইনে বিভিন্ন কাজ
          সম্পন্ন করার প্ল্যাটফর্ম তৈরি হচ্ছে।
        </p>
        <div className="status">
          <span className="dot" />
          Starter project is ready
        </div>
      </section>

      <section className="cards">
        <article className="card">
          <span className="card-icon">✓</span>
          <h2>Account</h2>
          <p>Email authentication integration.</p>
        </article>

        <article className="card">
          <span className="card-icon">▦</span>
          <h2>Tasks</h2>
          <p>Admin approved tasks.</p>
        </article>

        <article className="card">
          <span className="card-icon">৳</span>
          <h2>Wallet</h2>
          <p>Secure transaction management.</p>
        </article>
      </section>

      <footer>
        © {new Date().getFullYear()} TaskPay BD
      </footer>
    </main>
  );
}
