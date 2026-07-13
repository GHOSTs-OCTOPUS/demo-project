import { useRef } from "react";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";

import {
  EMAIL_CONFIG
} from "../../utils/emailConfig";

export default function ContactForm() {

  const form =
    useRef();

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        await emailjs.sendForm(
          EMAIL_CONFIG.SERVICE_ID,
          EMAIL_CONFIG.TEMPLATE_ID,
          form.current,
          EMAIL_CONFIG.PUBLIC_KEY
        );

        toast.success(
          "Message sent successfully!"
        );

        form.current.reset();

      } catch {

        toast.error(
          "Failed to send message."
        );
      }
    };

  return (
    <form
      ref={form}
      onSubmit={handleSubmit}
      className="contact-form"
    >

      <input
        type="text"
        name="name"
        placeholder="Your Name"
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Email Address"
        required
      />

      <input
        type="text"
        name="subject"
        placeholder="Subject"
        required
      />

      <textarea
        name="message"
        rows="6"
        placeholder="Your Message"
        required
      />

      <button
        type="submit"
        className="btn-primary"
      >
        Send Message
      </button>

    </form>
  );
}