const express = require("express");
const morgan = require("morgan");

const app = express();
const cors = require("cors");
const Person = require("./models/person");

app.use(cors());
app.use(express.json());
app.use(express.static("dist"));

morgan.token("body", (req, res) => {
  return JSON.stringify(req.body);
});

app.use(
  morgan(":method :url :status :res[content-length] - :response-time ms :body"),
);

// let people = [
//   {
//     id: "1",
//     name: "Arto Hellas",
//     number: "040-123456",
//   },
//   {
//     id: "2",
//     name: "Ada Lovelace",
//     number: "39-44-5323523",
//   },
//   {
//     id: "3",
//     name: "Dan Abramov",
//     number: "12-43-234345",
//   },
//   {
//     id: "4",
//     name: "Mary Poppendieck",
//     number: "39-23-6423122",
//   },
//   {
//     id: "5",
//     name: "hola Poppendieck",
//     number: "23-6423122",
//   },
// ];

app.get("/api/persons", (request, response) => {
  Person.find({}).then((persons) => {
    persons.forEach((person) => console.log(person));
    response.json(persons);
  });
});

app.get("/info", async (req, res) => {
  const people = await Person.find({})
  const count = people.length
  res.send(`Phonebook has info for ${(count)} people
        ${Date()}`);
});

app.get("/api/persons/:id", (req, res) => {
  const findId = req.params.id;

  Person.findById(req.params.id)
    .then((foundPerson) => {
      if (foundPerson) res.json(foundPerson);
      else res.status(404).end();
    })
    .catch((error) => {
      console.log(error);
      res.status(400).send({ error: "malinformed id" });
    });
});

app.delete("/api/persons/:id", (req, res, next) => {
  const id = req.params.id;
  Person.findByIdAndDelete(id)
    .then((result) => {
      res.status(204).end();
    })
    .catch((error) => next(error));
});

app.post("/api/persons", (req, res, next) => {
  let body = req.body;


  const newPerson = new Person({ name: body.name, number: body.number });

  newPerson.save().then((savedPerson) => {
    console.log(savedPerson);
    res.json(newPerson);
  }).catch(error => next(error));
});

app.put("/api/persons/:id", (req, res, next) => {
  Person.findById(req.params.id)
    .then((p) => {
      if (!p) {
        return res.status(400).end();
      }
      p.name = req.body.name;
      p.number = req.body.number;
      return p.save().then((updatedP) => res.json(updatedP)).catch(error=>next(error));
    })
    .catch((error) => next(error));
});

const errorHandler = (error, req, res, next) => {
  console.error(error.message);
  if (error.name === "CastError") {
    return res.status(400).send({ error: "malformatted id" });
  }
  else if(error.name ==="ValidationError") {
    console.log("bhai validation error ho gya")
    return res.status(400).send({error: error.message})
  }
  next(error);
};




app.use(errorHandler);
const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
