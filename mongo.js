const mongoose = require("mongoose");
require("dotenv").config();

const url = `mongodb+srv://${process.env.MONGODB_USERNAME}:${process.env.MONGODB_PASSWORD}@phonebook-dev.xabhhuv.mongodb.net/Phonebook`;
const url_temp = process.env.MONGODB_URI;
console.log("url =      ", url);
console.log("url_temp = ",url_temp)





mongoose.set("strictQuery", false);

mongoose.connect(url, { family: 4 });

const personSchema = new mongoose.Schema({
  name: String,
  number: String,
});

console.log("process.env.MONGODB_USERNAME =  ", process.env.MONGODB_USERNAME);
console.log("process.env.mongodb_password = ", process.env.MONGODB_PASSWORD);

const Person = mongoose.model("Person", personSchema);
if (process.argv[2] && process.argv[3]) {
  const person = new Person({
    name: process.argv[2],
    number: process.argv[3],
  });

  person.save().then((result) => {
    console.log(
      `added ${process.argv[2]} number ${process.argv[3]} to phonebook`,
    );
    mongoose.connection.close();
  });
} else {
  Person.find({}).then(result => {
  result.forEach(person => {
    console.log(person)
  })
  mongoose.connection.close()
})
}
