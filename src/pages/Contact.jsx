import { Toaster } from "react-hot-toast";

import ContactHero from "../components/contact/ContactHero";
import ContactInfo from "../components/contact/ContactInfo";
import ContactForm from "../components/contact/ContactForm";
import ContactMap from "../components/contact/ContactMap";

import "../components/contact/contact.css";

export default function Contact() {
  return (
    <>
      <Toaster />

      <ContactHero />

      <section className="section">

        <div className="container">

          <div className="contact-grid">

            <div>
              <ContactInfo />
            </div>

            <div>
              <ContactForm />
            </div>

          </div>

        </div>

      </section>

      <ContactMap />
    </>
  );
}