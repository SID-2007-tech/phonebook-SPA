
const express = require("express");
const morgan = require("morgan");

const app = express();
const cors = require('cors')

app.use(cors())
app.use(express.json());
app.use(express.static('dist'))

morgan.token("body", (req, res) => {
  return JSON.stringify(req.body);
});

app.use(
  morgan(":method :url :status :res[content-length] - :response-time ms :body")
);


let people = [
  {
    id: "1",
    name: "Arto Hellas",
    number: "040-123456",
  },
  {
    id: "2",
    name: "Ada Lovelace",
    number: "39-44-5323523",
  },
  {
    id: "3",
    name: "Dan Abramov",
    number: "12-43-234345",
  },
  {
    id: "4",
    name: "Mary Poppendieck",
    number: "39-23-6423122",
  },
  {
    id: "5",
    name: "hola Poppendieck",
    number: "23-6423122",
  },
];

app.get("/api/persons", (request, response) => {
  response.json(people);
});

app.get("/info", (req, res) => {
  res.send(`Phonebook has info for ${people.length} people
        ${Date()}`);
});

app.get("/api/persons/:id", (req, res) => {
  const findId = req.params.id;
  console.log("req.params.id = ", findId);
  const findIdPerson = people.find((curr) => curr.id === findId);
  if (findIdPerson) {
    res.json(findIdPerson);
  } else {
    res.status(404).end();
  }
});

app.delete("/api/persons/:id", (req, res) => {
  const id = req.params.id;
  people = people.filter((curr) => curr.id !== id);
  res.status(204).end();
});

app.post("/api/persons", (req, res) => {
  console.log("post request has arrived")
  let body = req.body;

  if (!body.name || !body.number) {
    return res.status(400).json({ error: "content missing" });
  }

  if(people.some((curr)=>curr.name.trim().toUpperCase()===body.name.trim().toUpperCase())){
    return res.status(400).json({error: "name must be unique"})
  }

  const newPerson = {
    name: body.name,
    number: body.number,
    id: String(Math.trunc(Math.random() * 10000)),
  };
  people = people.concat(newPerson);
  res.json(newPerson);
});


const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
