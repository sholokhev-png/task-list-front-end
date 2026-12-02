import { useState } from 'react';
import PropTypes from 'prop-types';

const NewTaskForm = ({ addTask }) => {
  const [title, setTitle] = useState('');
  const handleSubmit = (event) => {
    event.preventDefault();
    addTask(title);
    setTitle('');
  };


  return (
    <form onSubmit={handleSubmit}>

      <input
        type="text"
        value={title}
        onChange={(event) => {
          setTitle(event.target.value);
        }}
      />

      <button type="submit">
                Add Task
      </button>
    </form>
  );
};

NewTaskForm.propTypes = {
  addTask: PropTypes.func.isRequired,
};

export default NewTaskForm;