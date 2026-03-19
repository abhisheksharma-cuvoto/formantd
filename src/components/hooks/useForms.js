export const personalFields = [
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
    name: "button",
    type: "button",
    text: "Continue",
  },
];

export const contactFields = [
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
    name: "button",
    type: "button",
    text: "Continue",
  },
];

export const locationFields = [
  {
    name: "address",
    label: "Address",
    placeholder: "your address",
    rules: [{ required: true, message: "address is required" }],
  },
  {
    name: "city",
    label: "City",
    placeholder: "your city",
    rules: [{ required: true, message: "city is required" }],
  },
  {
    name: "district",
    label: "District",
    placeholder: "your district",
    rules: [{ required: true, message: "district is required" }],
  },
  {
    name: "pincode",
    label: "Pincode",
    placeholder: "11****",
    rules: [{ required: true, message: "pincode is required" }],
  },
  {
    name: "button",
    type: "button",
    text: "Submit",
  },
];

export const useItems = (contact, location) => {
  return [
    {
      title: "Personal Info",
      field: personalFields,
      name: "personal",
    },
    {
      title: "Contact Info",
      field: contactFields,
      name: "contact",
      disabled: contact.length === 0,
    },
    {
      title: "Loacation Info",
      field: locationFields,
      name: "location",
      disabled: location.length === 0,
    },
  ];
};
