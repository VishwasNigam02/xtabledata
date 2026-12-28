import { useRef, useState } from "react";
import "./App.css";

const EMPTY_PERSON = { place: "", name: "", age: "" };

function App() {
  const [person, setPerson] = useState(EMPTY_PERSON);
  const [people, setPeople] = useState([]);
  const placeRef = useRef(null);
  const nextId = useRef(1);

  // Each input's name matches a key in the person object
  const handleChange = (event) => {
    const { name, value } = event.target;
    setPerson((prevPerson) => ({ ...prevPerson, [name]: value }));
  };

  const clearForm = () => {
    setPerson(EMPTY_PERSON);
    placeRef.current.focus();
  };

  // The browser only calls this once every input passes its own checks
  const handleSubmit = (event) => {
    event.preventDefault();

    // An id keeps rows apart even when their details are the same
    const newPerson = {
      id: nextId.current,
      place: person.place.trim(),
      name: person.name.trim(),
      age: person.age,
    };
    nextId.current += 1;
    setPeople((prevPeople) => [...prevPeople, newPerson]);
    clearForm();
  };

  const removePerson = (id) => {
    setPeople((prevPeople) => prevPeople.filter((entry) => entry.id !== id));
    // The clicked button disappears, so give keyboard users a place to go on
    placeRef.current.focus();
  };

  return (
    <main className="card">
      <h1>Add People to Table</h1>
      <p className="subtitle">Enter Place, Name, and Age, then click Add.</p>
      <form onSubmit={handleSubmit}>
        <div className="fields">
          <label>
            Place
            <input
              ref={placeRef}
              type="text"
              name="place"
              placeholder="e.g. Mumbai"
              autoComplete="off"
              required
              pattern=".*\S.*"
              title="Enter a place"
              value={person.place}
              onChange={handleChange}
            />
          </label>
          <label>
            Name
            <input
              type="text"
              name="name"
              placeholder="e.g. Akash"
              autoComplete="off"
              required
              pattern=".*\S.*"
              title="Enter a name"
              value={person.name}
              onChange={handleChange}
            />
          </label>
          <label>
            Age
            <input
              type="number"
              name="age"
              placeholder="e.g. 24"
              min="0"
              required
              value={person.age}
              onChange={handleChange}
            />
          </label>
        </div>
        <button type="submit" className="add-button">
          Add
        </button>
        <button type="button" className="clear-button" onClick={clearForm}>
          Clear
        </button>
      </form>
      {people.length === 0 ? (
        <p className="empty">No entries yet. Add your first row!</p>
      ) : (
        <div className="table-box">
          <table>
            <thead>
              <tr>
                <th scope="col">Place</th>
                <th scope="col">Name</th>
                <th scope="col">Age</th>
                <th scope="col">
                  <span className="visually-hidden">Action</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {people.map(({ id, place, name, age }) => (
                <tr key={id}>
                  <td>{place}</td>
                  <td>{name}</td>
                  <td>{age}</td>
                  <td>
                    <button
                      type="button"
                      className="remove-button"
                      aria-label={`Remove ${name}`}
                      onClick={() => removePerson(id)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}

export default App;
