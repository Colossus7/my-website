import React, {useRef, useState} from 'react'
import { TitleHeader } from "../components/TitleHeader.jsx";
import ContactExperience from "../components/ContactExperience.jsx";
import emailjs from '@emailjs/browser';

const Contact = () => {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    try {
    await emailjs.sendForm(
      import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
      formRef.current,
      import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY,
    ) //Reset Form after submission
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      console.error('Failed to submit contact form', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="contact" className="flex-center section-padding">
      <div className="w-full h-full px-5 md:px-12">
        <TitleHeader
          title="Get in Touch"
          sub="📫 Have a project or question? Let's connect!"
        />

        {/* Content grid */}
        <div className="mt-16 grid-12-cols items-start">
          {/* Left: Contact Form */}
          <div className="xl:col-span-5">
            <div className="flex-center card-border rounded-xl p-10">
              <form onSubmit={handleSubmit} className="w-full flex flex-col gap-7" ref={formRef}>
                <div>
                  <label htmlFor="name">Your Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="John Doe"
                    required
                    aria-label="Your name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                    aria-label="Your email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    placeholder="Tell me your message.."
                    required
                    aria-label="Your message"
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full px-4 py-4 bg-white text-black
                    rounded-md transition-colors
                    hover:bg-white/90 focus:outline-none
                    focus:ring-2 focus:ring-white/70"
                  >
                    <p className="text">{loading ? 'Sending....' : 'Send Message'}</p>
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Right: 3D Experience placeholder */}
          <div className="xl:col-span-7 min-h-96">
            <div className="w-full h-full bg-[#cd7c2e] hover:cursor-grab rounded-3xl overflow-hidden">
              <ContactExperience />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact
