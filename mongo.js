const mongoose = require('mongoose')

if (process.argv.length < 3) {
  console.log(
    'Por favor, proporciona los siguientes argumentos para agregar a una persona: '
  )
  console.log('  node mongo.js <contraseña> [nombre] [numero]')
  console.log(
    'Si quieres visualizar todos los contactos de la agenda, escribá lo siguiente: '
  )
  console.log('  node mongo.js <contraseña>')
  process.exit(1)
}

const contraseña = process.argv[2]
const nombre = process.argv[3]
const numero = process.argv[4]

const url = `mongodb+srv://matidirisio:${contraseña}@cluster0.vw2yocc.mongodb.net/agendatelefonicaApp?retryWrites=true&w=majority&appName=Cluster0`

mongoose.set('strictQuery', false)

mongoose.connect(url)

const personaSchema = new mongoose.Schema({
  name: String,
  number: String,
})

const Persona = mongoose.model('Persona', personaSchema)

if (process.argv.length === 3) {
  Persona.find({}).then((personas) => {
    console.log('Agenda telefónica: ')
    personas.forEach((persona) => {
      console.log(`${persona.name} ${persona.number}`)
    })
    mongoose.connection.close()
  })

 
} else if (process.argv.length === 5) {
  const persona = new Persona({
    name: nombre,
    number: numero,
  })

  persona.save().then(() => {
    console.log(
      `Se agregó a ${nombre} con el número ${numero} a la agenda telefónica`
    )
    mongoose.connection.close()
  })

} else {
  console.log('Formato incorrecto. Por favor, revisa los ejemplos: ')
  console.log('  node mongo.js <contraseña>')
  console.log('  node mongo.js <contraseña> Anna 040-1234556')
  mongoose.connection.close()
}