export const useContactForm = () => {
  return [
    {
      name: "firstname",
      label: "First Name",
      placeholder: "your first name",
      rules: [{ required: true, message: "first name is required" }],
    },
    {
      name: "lastname",
      label: "last Name",
      placeholder: "your last name",
      rules: [{ required: true, message: "last name is required" }],
    },
    {
      name: "email",
      label: "Email",
      placeholder: "your email",
      rules: [
        { required: true, message: "email is required" },
        { type: "email", message: "Invalid Email" },
      ],
    },
    {
      name: "phone",
      label: "Phone",
      placeholder: "+91-****",
      rules: [
        { required: true, message: "phone number is required" },
        {
          validator: (_, value) => {
            if (!value || /^\d{9,}$/.test(value)) return Promise.resolve();

            return Promise.reject("Enter a valid phone number");
          },
        },
      ],
    },
    {
      name: "city",
      label: "City",
      placeholder: "your city",
      rules: [{ required: true, message: "city is required" }],
    },
    {
      name: "button",
      type: "button",
      text: "Button",
    },
  ];
};
