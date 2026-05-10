require('dotenv').config()
const express = require('express')
const morgan = require('morgan')
const cors = require('cors')

const Persona = require('./models/persona')

const app = express()

const controladorDeErrores = (error, request, response, next) => {
  console.error(error.message)

  if (error.name === 'CastError') {
    return response.status(400).send({ error: 'ID con formato incorrecto' })
  } else if (error.name === 'ValidationError') {
    return response.status(400).json({ error: error.message })
  }

  next(error)
}

app.use(express.static('dist'))
app.use(express.json())
app.use(cors())

morgan.token('body', (req) => JSON.stringify(req.body))

app.use(
  morgan((tokens, req, res) => {
    const log = [
      tokens.method(req, res),
      tokens.url(req, res),
      tokens.status(req, res),
      tokens.res(req, res, 'content-length'),
      '-',
      tokens['response-time'](req, res),
      'ms',
    ].join(' ')

    return req.method === 'POST' ? `${log} ${tokens.body(req, res)}` : log
  })
)

app.get('/api/persons', (request, response) => {
  Persona.find({}).then((personas) => {
    response.json(personas)
  })
})

app.get('/info', (request, response, next) => {
  Persona.countDocuments({})
    .then((cantidad) => {
      const fecha = new Date()
      response.send(`
        <p>La agenda telefónica tiene información de ${cantidad} personas</p>
        <p>${fecha}</p>
      `)
    })
    .catch((error) => next(error))
})

app.get('/api/persons/:id', (request, response, next) => {
  Persona.findById(request.params.id)
    .then((persona) => {
      if (persona) {
        response.json(persona)
      } else {
        response.status(404).end()
      }
    })
    .catch((error) => next(error))
})

app.delete('/api/persons/:id', (request, response, next) => {
  Persona.findByIdAndDelete(request.params.id)
    .then(() => {
      response.status(204).end()
    })
    .catch((error) => next(error))
})

app.post('/api/persons', (request, response, next) => {
  const nuevaPersona = request.body

  if (!nuevaPersona.name || !nuevaPersona.number) {
    return response.status(400).json({
      error: 'Falta el nombre o el número',
    })
  }

  const persona = new Persona({
    name: nuevaPersona.name,
    number: nuevaPersona.number,
  })

  persona
    .save()
    .then((personaGuardada) => {
      response.status(201).json(personaGuardada)
    })
    .catch((error) => next(error))
})

app.put('/api/persons/:id', (request, response, next) => {
  const { name, number } = request.body

  Persona.findById(request.params.id)
    .then((persona) => {
      if (!persona) {
        return response.status(404).end()
      }

      persona.name = name
      persona.number = number

      return persona.save().then((personaActualizada) => {
        response.json(personaActualizada)
      })
    })
    .catch((error) => next(error))
})

const rutaDesconocida = (request, response) => {
  response.status(404).send({ error: 'Ruta no encontrada' })
}

app.use(rutaDesconocida)
app.use(controladorDeErrores)

const PORT = process.env.PORT || 10000
app.listen(PORT, () => {
  console.log(`Servidor escuchando en: http://localhost:${PORT}`)
})