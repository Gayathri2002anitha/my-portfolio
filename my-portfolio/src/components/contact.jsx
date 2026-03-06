function Contact() {
  return (
    <section id="contact" className="section">
      <h2>Contact Me</h2>

      <input type="text" placeholder="Your Name..." />
      <input type="email" placeholder="Your Email..." />
      <textarea placeholder="Your Message..."></textarea>

      <div>
        <button>Back</button>
        <button>Send</button>
      </div>
    </section>
  );
}

export default Contact;