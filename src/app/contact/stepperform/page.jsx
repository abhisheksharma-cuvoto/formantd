"use client";

import { Flex, Form, Steps } from "antd";
import { useItems } from "@/components/hooks/useForms";
import { useState } from "react";
import StepperForm from "@/components/Stepper/StepperForm";

function Stepper() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [current, setCurrent] = useState(0); // it tells on which step we are
  const [formData, setFormData] = useState({
    personal: {},
    contact: {},
    location: {},
  });
  const items = useItems(
    Object.keys(formData.personal),
    Object.keys(formData.contact),
  );

  const [form] = Form.useForm(); // Create form instance

  const handleForm = (data, name) => {
    setFormData((prev) => ({ ...prev, [name]: data }));
    if (current === 2) {
      setIsSubmitted(true);
      form.resetFields(); // Reset form
      setCurrent(0);
    } else {
      setCurrent((prev) => prev + 1);
    }
  };

  return (
    <main className="min-h-screen flex justify-center items-center">
      <section>
        <h1 className="text-3xl font-semibold text-center py-10">
          Stepper Form
        </h1>
        {isSubmitted && (
          <p className="px-8 py-6 text-lg text-green-600 bg-zinc-100 rounded-md mb-10">
            Form Submitted Successfully!
          </p>
        )}
        <div className="flex flex-col  gap-8 bg-zinc-200 p-10 rounded-2xl border border-zinc-300">
          <Flex>
            {" "}
            {/* Layout component used to arrange items */}
            <Steps
              className="w-full"
              current={current} // tells which step is active right now
              onChange={setCurrent}
              items={items} // define all the steps in an array
              titlePlacement="vertical" // controls where the step title appears relative to the icon
            />
          </Flex>
          <StepperForm
            form={form}
            formFields={items[current].field}
            onFinish={(data) => handleForm(data, items[current].name)}
          />
        </div>
      </section>
    </main>
  );
}

export default Stepper;
