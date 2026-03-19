"use client";

import { useState } from "react";
import { Form } from "antd";
import InputField from "@/components/InputField";
import { useContactForm } from "@/components/hooks/useContactForm";

function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(true);
  const contactfields = useContactForm();

  const handleForm = (data) => {
    console.log({ data });
    setIsSubmitted(true);
  };

  return (
    <main className="min-h-screen flex justify-center items-center">
      <section>
        <h1 className="text-3xl font-semibold text-center py-10">
          Contact Form
        </h1>
        {isSubmitted && (
          <p className="px-8 py-6 text-lg text-green-600 bg-zinc-100 rounded-md mb-10">
            Form Submitted Successfully!
          </p>
        )}
        <Form
          onFinish={handleForm} // handle for success
          onFinishFailed={(error) => {
            // handle form submission failure
            console.warn(error);
            setIsSubmitted(false);
          }}
          labelCol={{ span: 10 }} // space (grid width) for label (24-grid system)
          wrapperCol={{ span: 14 }} // for input field
        >
          {contactfields.map((field) => (
            <InputField key={field.name} field={field} />
          ))}
        </Form>
      </section>
    </main>
  );
}

export default Contact;
