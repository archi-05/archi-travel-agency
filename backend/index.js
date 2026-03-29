const express = require('express');
require('dotenv').config() ;
const cors = require('cors');
const mongoose = require('mongoose');

const port = process.env.PORT || 3000;


mongoose.connect(process.env.MONGO_DB_URL).then(()=>{
   console.log('Connected to MongoDB')  
}).catch((err)=>{
  console.error('Could not connect to MongoDB:', err)
});


const contactSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  travelFrom: { type: String, required: true },
  travelTo: { type: String, required: true },
  destination: { type: String, required: true },
  travelType: { type: String, required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const Contact = mongoose.model('Contact', contactSchema);

const app = express();
app.use(cors({ origin: [process.env.FRONTEND_URL]}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.get('/', (req, res) => {
  res.send('Country Escape');
});


app.post('/contact', async (req, res) => {
  try {
    const { firstName, lastName, email, phone, travelFrom, travelTo, destination, travelType, message } = req.body;
    const newContact = new Contact({ firstName, lastName, email, phone, travelFrom, travelTo, destination, travelType, message });
    await newContact.save();
    res.status(201).json({ message: 'Contact saved successfully' });
  } catch (error) {
    console.error('Error while saving contact:', error);
    res.status(500).json({ message: 'Error while saving contact' });
  }
}); 

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});


module.exports = app;