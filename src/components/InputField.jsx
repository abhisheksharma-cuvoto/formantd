import { Form, Input, Button } from "antd";

function InputField({ field }) {
  const { name, label, type, text, placeholder, rules } = field;

  const renderInput = () => {
    if (type === "password") {
      return <Input.Password placeholder={placeholder} />;
    } else if (type === "button") {
      return (
        <Button block type="primary" htmlType="submit">
          {text}
        </Button>
      );
    }
    return <Input placeholder={placeholder} />;
  };

  return (
    <Form.Item
      name={name}
      label={label}
      rules={rules}
      wrapperCol={type === "button" && { span: 24 }}
    >
      {renderInput()}
    </Form.Item>
  );
}

export default InputField;
