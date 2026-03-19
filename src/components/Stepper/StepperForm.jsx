import InputField from "@/components/InputField";
import { Form } from "antd";

function StepperForm({ formFields, onFinish, form }) {
  return (
    <Form
      form={form}
      onFinish={onFinish}
      labelCol={{ span: 10 }}
      wrapperCol={{ span: 14 }}
    >
      {formFields.map((field) => (
        <InputField key={field.name} field={field} />
      ))}
    </Form>
  );
}

export default StepperForm;
