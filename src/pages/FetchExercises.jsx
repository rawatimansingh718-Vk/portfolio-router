import { useEffect, useState } from "react";

function ExerciseCard({ number, title, explanation, code }) {
  return (
    <article className="github-card">
      <span className="api-label">EXERCISE {number}</span>
      <h2>{title}</h2>
      <p>{explanation}</p>
      <pre style={{
        background: "#0f172a",
        color: "#e2e8f0",
        padding: "16px",
        borderRadius: "10px",
        overflowX: "auto",
        whiteSpace: "pre-wrap",
        fontSize: "13px"
      }}>
        <code>{code}</code>
      </pre>
    </article>
  );
}

function PostDemo() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchPost() {
    try {
      setLoading(true);
      setError("");
      setPost(null);

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts/1"
      );

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      const data = await response.json();
      setPost(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="github-card">
      <h2>Live Fetch Demonstration</h2>
      <p>Click the button to fetch Post #1 from JSONPlaceholder.</p>

      <button onClick={fetchPost} disabled={loading}>
        {loading ? "Loading..." : "Fetch Post #1"}
      </button>

      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      {post && (
        <div>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
          <p><strong>Post ID:</strong> {post.id}</p>
          <p><strong>User ID:</strong> {post.userId}</p>
        </div>
      )}
    </div>
  );
}

export default function FetchExercises() {
  return (
    <section className="page">
      <span className="api-label">WEEK 14 · API INTEGRATION</span>
      <h1>React Fetch API Exercises</h1>
      <p>
        Four exercises demonstrating asynchronous JavaScript,
        React useEffect, Fetch API, JSON parsing, and error handling.
      </p>

      <div className="github-grid">
        <ExerciseCard
          number="01"
          title="Why should useEffect not be async?"
          explanation="useEffect expects its callback to return either nothing or a cleanup function. An async function always returns a Promise. Therefore, define an async function inside the effect and call it."
          code={`// Correct approach

useEffect(() => {
  async function getData() {
    const response = await fetch(url);
    const data = await response.json();
    setData(data);
  }

  getData();
}, []);`}
        />

        <ExerciseCard
          number="02"
          title="Fetch Post #1"
          explanation="Fetch data from JSONPlaceholder. Display loading while waiting, handle errors, and show the returned post."
          code={`const response = await fetch(
  "https://jsonplaceholder.typicode.com/posts/1"
);

if (!response.ok) {
  throw new Error("Failed to fetch");
}

const data = await response.json();
setPost(data);`}
        />

        <ExerciseCard
          number="03"
          title="JSON.parse() vs response.json()"
          explanation="JSON.parse() converts a JSON string into a JavaScript object. response.json() reads the HTTP response body and asynchronously parses its JSON content."
          code={`// JSON.parse()
const object = JSON.parse(
  '{"name":"Iman"}'
);

// response.json()
const response = await fetch(url);
const data = await response.json();`}
        />

        <ExerciseCard
          number="04"
          title="Validate HTTP Status and Content Type"
          explanation="Check response.ok to detect HTTP errors. Check the Content-Type header to ensure the server returned JSON before parsing it."
          code={`const response = await fetch(url);

if (!response.ok) {
  throw new Error(
    \`HTTP Error: \${response.status}\`
  );
}

const contentType =
  response.headers.get("content-type");

if (!contentType?.includes("application/json")) {
  throw new Error("Response is not JSON");
}

const data = await response.json();`}
        />
      </div>

      <div style={{ marginTop: "30px" }}>
        <PostDemo />
      </div>

      <div className="github-card" style={{ marginTop: "25px" }}>
        <h2>What I Learned</h2>
        <ul>
          <li>How asynchronous functions work in React.</li>
          <li>How to retrieve information using Fetch API.</li>
          <li>How to handle loading and error states.</li>
          <li>How to parse JSON responses.</li>
          <li>How to validate HTTP responses safely.</li>
        </ul>
      </div>
    </section>
  );
}
