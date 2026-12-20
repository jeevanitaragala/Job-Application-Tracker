require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()

const Job = require('./models/Job')

const app = express()

app.use(cors())
app.use(express.json())

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected Successfully!'))
  .catch(error => console.log('MongoDB Error:', error.message))

// Home route
app.get('/', (req, res) => {
  res.send('JobTrack Backend is running!')
})

// GET all jobs
app.get('/api/jobs', async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 })
    res.json(jobs)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// POST new job
app.post('/api/jobs', async (req, res) => {
  try {
    const newJob = new Job(req.body)
    const savedJob = await newJob.save()
    res.status(201).json(savedJob)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

app.delete('/api/jobs/:id', async (req, res) => {
  try {
    const deletedJob = await Job.findByIdAndDelete(req.params.id)

    if (!deletedJob) {
      return res.status(404).json({
        message: 'Application not found'
      })
    }

    res.json({ message: 'Application deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

app.put('/api/jobs/:id', async (req, res) => {
  try {
    const updatedJob = await Job.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    if (!updatedJob) {
      return res.status(404).json({
        message: 'Application not found'
      })
    }

    res.json(updatedJob)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})


const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
