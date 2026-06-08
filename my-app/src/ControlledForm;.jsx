import { useState } from "react";

const ControlledForm = () => {
  const [name, setName] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    alert("Введене ім'я: " + name);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Ім'я:
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </label>

      <button type="submit">Надіслати</button>
    </form>
  );
};

export default ControlledForm;