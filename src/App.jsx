const Header = (props) => { return ( <div> <h1>{props.course.name}</h1> </div> ); }; 

const Part = (props) => { 
  return ( 
    <div> 
      <p> {props.part} {props.exercises} </p> 
    </div> 
  ); 
}; 

const Content = (props) => {
  return (
    <div>
      {props.course.parts.map(part => (
        <p key={part.id}>
          {part.name} {part.exercises}
        </p>
      ))}
    </div>
  );
};

const Course = (props) => { 
  return ( 
    <div> 
      <Header course={props.course} /> 
      <Content course={props.course} /> 
      <Total course={props.course} /> 
    </div> 
  ); 
}; 

const Total = (props) => {
  const total = props.course.parts.reduce(
    (sum, part) => sum + part.exercises,
    0
  );

  return <p><strong>total of {total} exercises</strong></p>;
};

import { useEffect, useState } from 'react'

const Name = (props) => {
  return (
    <div>
      <p>{props.name}{props.number}</p>
    </div>
  )
}

const Notification = ({ Successmessage }) => {
  if (Successmessage === null) {
    return null
  }

  return (
    <div className="success">
      {Successmessage}
    </div>
  )
}

const Filter = (props) => {
  return (
    <div>
      filter shown with <input value={props.value} onChange={props.onChange} />
    </div>
  )
}

const PersonForm = (props) => {
  return (
    <form onSubmit={props.onSubmit}>
      <div>
        name: <input value={props.nameValue} onChange={props.nameOnChange} />
      </div>
      <div>
        number: <input value={props.numberValue} onChange={props.numberOnChange} />
      </div>
      <div>
        <button type="submit">add</button>
      </div>
    </form>
  )
}

const Persons = (props) => {
  return (
    <div>
      {props.persons.map(person => (
        <p key={person.id}>{person.name}: {person.number}</p>
      ))}
    </div>
  )
}

import { useEffect, useState } from 'react'
import personService from './services/persons'

personService
  .create(personObject)
  .then(returnedPerson => {

    setPersons(persons.concat(returnedPerson.data))

    setNewName('')
    setNewNumber('')
  })

  .catch(error => {

    setErrorMessage(error.response.data.error)

    setTimeout(() => {
      setErrorMessage(null)
    }, 5000)

  })

const App = () => {
  const [persons, setPersons] = useState([])

  useEffect(() => {
    personService
      .getAll()
      .then(response => {
        setPersons(response.data)
      })
  }, [])

  const addPerson = (event) => {
    event.preventDefault()

    const personObject = {
      name: newName,
      number: newNumber
    }

    personService
      .create(personObject)
      .then(response => {
        setPersons(persons.concat(response.data))
      })
  }

  return (
    <div>
      {persons.map(person =>
        <p key={person.id}>
          {person.name} {person.number}
        </p>
      )}
    </div>
  )
}

export default App