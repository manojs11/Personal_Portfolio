import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Contact = () => {
  const form = useRef();
  const [isSending, setIsSending] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();

    setIsSending(true);

    try {
      const response = await emailjs.sendForm(
        "service_ch4cyqh",
        "template_zz5hgyy",
        form.current,
        {
          publicKey: "xd1ASqR7b1TF37-aS",
        }
      );

      console.log("EmailJS Success:", response);

      toast.success("Message sent successfully! ✅", {
        position: "top-right",
        autoClose: 3000,
        theme: "dark",
      });

      form.current.reset();

    } catch (error) {
      console.error("EmailJS Error:", error);
      console.error("Status:", error.status);
      console.error("Message:", error.text);

      toast.error(
        error.text || "Failed to send message. Please try again.",
        {
          position: "top-right",
          autoClose: 5000,
          theme: "dark",
        }
      );

    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 py-10 sm:py-12 md:py-16 px-4 sm:px-6 md:px-10 lg:px-12"
    >
      <ToastContainer />

      <div className="max-w-5xl mx-auto w-full flex flex-col items-center justify-center">
        {/* Section Title */}
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            CONTACT
          </h2>

          <div className="w-24 h-1 bg-purple-500 mx-auto mt-3"></div>

          <p className="text-gray-400 mt-3 text-sm sm:text-base font-medium max-w-2xl mx-auto">
            I&apos;d love to hear from you—reach out for any opportunities or questions!
          </p>
        </div>

        {/* Contact Form */}
        <div className="mt-2 sm:mt-4 w-full max-w-md bg-[#0d081f] p-4 sm:p-5 rounded-lg shadow-lg border border-gray-700">

          <h3 className="text-base sm:text-lg font-semibold text-white text-center">
            Connect With Me 🚀
          </h3>

          <form
            ref={form}
            onSubmit={sendEmail}
            className="mt-3.5 flex flex-col space-y-3"
          >

            <input
              type="email"
              name="user_email"
              placeholder="Your Email"
              required
              className="w-full p-2.5 rounded-md bg-[#131025] text-white text-sm border border-gray-600 focus:outline-none focus:border-purple-500"
            />

            <input
              type="text"
              name="user_name"
              placeholder="Your Name"
              required
              className="w-full p-2.5 rounded-md bg-[#131025] text-white text-sm border border-gray-600 focus:outline-none focus:border-purple-500"
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              required
              className="w-full p-2.5 rounded-md bg-[#131025] text-white text-sm border border-gray-600 focus:outline-none focus:border-purple-500"
            />

            <textarea
              name="message"
              placeholder="Message"
              rows="4"
              required
              className="w-full p-2.5 rounded-md bg-[#131025] text-white text-sm border border-gray-600 focus:outline-none focus:border-purple-500"
            />

            <button
              type="submit"
              disabled={isSending}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-500 py-2.5 px-4 text-sm sm:text-base text-white font-semibold rounded-md hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSending ? "Sending..." : "Send"}
            </button>

          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;