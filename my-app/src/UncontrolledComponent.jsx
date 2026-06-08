const UncontrolledComponent = ({counter}) => {
  const handleSubmit = (event) => {
    event.preventDefault(); 
    const enteredName = event.target.elements.name.value; 
    alert('Введене ім\'я: ' + enteredName);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Ім'я: {counter}
        <input type="text" name="name" />
      </label>
      <button type="submit">Надіслати</button>
    </form>
  );
};

export default UncontrolledComponent;