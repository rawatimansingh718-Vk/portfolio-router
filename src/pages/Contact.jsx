import { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    console.log({ name, email, message });
    alert("Thank you! Your message has been submitted.");
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <section className="page">
      <h1>Contact Me</h1>
      <p>Send me a message using the form below.</p>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label>Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} required />
        <label>Email</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <label>Message</label>
        <textarea value={message} onChange={(e) => setMessage(e.target.value)} required />
        <button type="submit">Send Message</button>
      </form>
    </section>
  );
}
