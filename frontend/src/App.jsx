
import { useState, useEffect } from 'react'
import './App.css'

const API_URL = 'http://localhost:5000/api/jobs'

function App() {
  const [jobs, setJobs] = useState([])
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')
  const [location, setLocation] = useState('')
  const [status, setStatus] = useState('Applied')
  const [loading, setLoading] = useState(true)

  // Load applications from backend
  useEffect(() => {
    async function fetchJobs() {
      try {
        const response = await fetch(API_URL)

        if (!response.ok) {
          throw new Error('Unable to load applications')
        }

        const data = await response.json()
        setJobs(data)
      } catch (error) {
        alert(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchJobs()
  }, [])

  // Add application
  async function addJob(e) {
    e.preventDefault()

    if (!company.trim() || !role.trim()) {
      alert('Please enter company name and job role')
      return
    }

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          company,
          role,
          location,
          status
        })
      })

      if (!response.ok) {
        throw new Error('Failed to add application')
      }

      const newJob = await response.json()
      setJobs(prevJobs => [...prevJobs, newJob])

      setCompany('')
      setRole('')
      setLocation('')
      setStatus('Applied')
    } catch (error) {
      alert(error.message)
    }
  }

async function editJob(job) {
  const updatedCompany = window.prompt('Company Name:', job.company)
  if (updatedCompany === null) return

  const updatedRole = window.prompt('Job Role:', job.role)
  if (updatedRole === null) return

  const updatedLocation = window.prompt('Location:', job.location)
  if (updatedLocation === null) return

  const updatedStatus = window.prompt(
    'Status (Applied, Interview, Selected, Rejected):',
    job.status
  )
  if (updatedStatus === null) return

  const validStatuses = ['Applied', 'Interview', 'Selected', 'Rejected']

  if (!updatedCompany.trim() || !updatedRole.trim() ||
      !validStatuses.includes(updatedStatus)) {
    alert('Please enter valid details and status')
    return
  }

  try {
    const response = await fetch(`${API_URL}/${job._id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        company: updatedCompany,
        role: updatedRole,
        location: updatedLocation,
        status: updatedStatus
      })
    })

    if (!response.ok) throw new Error('Failed to update application')

    const updatedJob = await response.json()

    setJobs(prevJobs =>
      prevJobs.map(item =>
        item._id === job._id ? updatedJob : item
      )
    )
  } catch (error) {
    alert(error.message)
  }
}


  // Delete application
  async function deleteJob(id) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this application?'
    )

    if (!confirmDelete) return

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      })

      if (!response.ok) {
        throw new Error('Failed to delete application')
      }

      setJobs(prevJobs =>
        prevJobs.filter(job => job._id !== id)
      )
    } catch (error) {
      alert(error.message)
    }
  }
  const filteredJobs = jobs.filter(job => {
  const matchesSearch =
    job.company.toLowerCase().includes(search.toLowerCase()) ||
    job.role.toLowerCase().includes(search.toLowerCase())

  const matchesStatus =
    filterStatus === 'All' || job.status === filterStatus

  return matchesSearch && matchesStatus
})

  // Dashboard statistics
  const total = jobs.length
  const interviews = jobs.filter(
    job => job.status === 'Interview'
  ).length
  const selected = jobs.filter(
    job => job.status === 'Selected'
  ).length
  const rejected = jobs.filter(
    job => job.status === 'Rejected'
  ).length

  return (
    <div className="app-container">

      <header>
        <h1>JobTrack</h1>
        <p>Track your job applications in one place</p>
      </header>

      <section className="dashboard">

        <div className="stat-card">
          <h3>Total Applications</h3>
          <h2>{total}</h2>
        </div>

        <div className="stat-card">
          <h3>Interviews</h3>
          <h2>{interviews}</h2>
        </div>

        <div className="stat-card">
          <h3>Selected</h3>
          <h2>{selected}</h2>
        </div>

        <div className="stat-card">
          <h3>Rejected</h3>
          <h2>{rejected}</h2>
        </div>

      </section>

      <section className="form-section">

        <h2>Add New Application</h2>

        <form onSubmit={addJob}>

          <input
            type="text"
            placeholder="Company Name"
            value={company}
            onChange={e => setCompany(e.target.value)}
          />

          <input
            type="text"
            placeholder="Job Role"
            value={role}
            onChange={e => setRole(e.target.value)}
          />

          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={e => setLocation(e.target.value)}
          />

          <select
            value={status}
            onChange={e => setStatus(e.target.value)}
          >
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Selected">Selected</option>
            <option value="Rejected">Rejected</option>
          </select>

          <button type="submit">
            + Add Application
          </button>

        </form>

      </section>

      <section className="applications-section">

        <h2>My Applications</h2>

<div className="search-filter">
  <input
    type="text"
    placeholder="Search company or role..."
    value={search}
    onChange={e => setSearch(e.target.value)}
  />

  <select
    value={filterStatus}
    onChange={e => setFilterStatus(e.target.value)}
  >
    <option value="All">All Status</option>
    <option value="Applied">Applied</option>
    <option value="Interview">Interview</option>
    <option value="Selected">Selected</option>
    <option value="Rejected">Rejected</option>
  </select>
</div>

        

        {loading ? (
          <p>Loading applications...</p>
        ) : filteredJobs.length === 0 ? (
          <p>No applications added yet.</p>
        ) : (

          filteredJobs.map(job => (
            <div className="job-item" key={job._id}>

              <h3>{job.company}</h3>

              <p>
                {job.role} | {job.location}
              </p>

              <span>{job.status}</span>
              <button type="button" onClick={() => editJob(job)}>
               Edit
              </button>

              <button
                type="button"
                onClick={() => deleteJob(job._id)}
              >
                Delete
              </button>

            </div>
          ))

        )}

      </section>

    </div>
  )
}

export default App
