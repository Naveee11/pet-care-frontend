import { useState } from 'react'
import { Col, Row } from 'react-bootstrap'

import '../styles/petForm.css'
import API from '../services/api'
import Nav from '../components/nav'
import Footer from '../components/footer'

function PetForm () {
  const [form, setForm] = useState({
    name: '',
    type: 'dog',
    breed: '',
    age: '',
    notes: [],
    reminders: [],
    image: null
  })
  const [currentNote, setCurrentNote] = useState('')
  const [currentReminder, setCurrentReminder] = useState('')
  const [preview, setPreview] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  const petTypes = ['dog', 'cat', 'bird', 'fish', 'rabbit', 'hamster', 'other']

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleImageChange = e => {
    const file = e.target.files[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setErrorMessage('Image size should be less than 5MB')
        return
      }
      setForm({ ...form, image: file })
      setPreview(URL.createObjectURL(file))
      setErrorMessage('')
    }
  }

  const addNote = () => {
    if (currentNote.trim()) {
      setForm({
        ...form,
        notes: [...form.notes, currentNote.trim()]
      })
      setCurrentNote('')
    }
  }

  const removeNote = index => {
    const newNotes = [...form.notes]
    newNotes.splice(index, 1)
    setForm({ ...form, notes: newNotes })
  }

  const addReminder = () => {
    if (currentReminder.trim()) {
      setForm({
        ...form,
        reminders: [...form.reminders, currentReminder.trim()]
      })
      setCurrentReminder('')
    }
  }

  const removeReminder = index => {
    const newReminders = [...form.reminders]
    newReminders.splice(index, 1)
    setForm({ ...form, reminders: newReminders })
  }

  const handleSubmit = async e => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrorMessage('')
    setSuccessMessage('')

    const formData = new FormData()
    formData.append('name', form.name)
    formData.append('type', form.type)
    formData.append('breed', form.breed)
    formData.append('age', form.age)
    form.notes.forEach(note => formData.append('notes', note))
    form.reminders.forEach(reminder => formData.append('reminders', reminder))

    if (form.image) {
      formData.append('image', form.image)
    }

    try {
      const res = await API.post('/pets', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      })

      setSuccessMessage('Pet added successfully!')
      setForm({
        name: '',
        type: 'dog',
        breed: '',
        age: '',
        notes: [],
        reminders: [],
        image: null
      })
      setPreview('')
      setCurrentNote('')
      setCurrentReminder('')

      setTimeout(() => setSuccessMessage(''), 5000)
    } catch (err) {
      console.error('Error adding pet:', err)
      setErrorMessage(
        err.response?.data?.message || 'Failed to add pet. Please try again.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      {/* Nav */}
      <Nav />

      <div className='container mt-4'>
        <Row className='mb-4'>
          <Col>
            <h1 className='text-start'>Create Pet</h1>
          </Col>
        </Row>
        <div className='card shadow-sm'>
          <div className='card-body'>
            {successMessage && (
              <div
                className='alert alert-success alert-dismissible fade show'
                role='alert'
              >
                {successMessage}
                <button
                  type='button'
                  className='btn-close'
                  onClick={() => setSuccessMessage('')}
                ></button>
              </div>
            )}

            {errorMessage && (
              <div
                className='alert alert-danger alert-dismissible fade show'
                role='alert'
              >
                {errorMessage}
                <button
                  type='button'
                  className='btn-close'
                  onClick={() => setErrorMessage('')}
                ></button>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className='row mb-4'>
                {/* Image Upload */}
                <div className='col-md-4 mb-3 mb-md-0'>
                  <div className='form-group'>
                    <label htmlFor='image' className='d-block cursor-pointer'>
                      {preview ? (
                        <div className='position-relative'>
                          <img
                            src={preview}
                            alt='Pet preview'
                            className='img-thumbnail w-100'
                            style={{ height: '250px', objectFit: 'cover' }}
                          />
                          <div className='position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-dark bg-opacity-50 text-white'>
                            Change Image
                          </div>
                        </div>
                      ) : (
                        <div
                          className='border rounded p-4 text-center'
                          style={{ height: '250px' }}
                        >
                          <div className='d-flex flex-column align-items-center justify-content-center h-100'>
                            <svg
                              viewBox='0 0 24 24'
                              width='48'
                              height='48'
                              className='mb-2'
                            >
                              <path
                                fill='currentColor'
                                d='M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z'
                              />
                            </svg>
                            <span>Upload Pet Image</span>
                          </div>
                        </div>
                      )}
                    </label>
                    <input
                      type='file'
                      id='image'
                      name='image'
                      accept='image/*'
                      onChange={handleImageChange}
                      className='d-none'
                    />
                    <small className='form-text text-muted'>
                      Max size: 5MB
                    </small>
                  </div>
                </div>

                {/* Basic Info */}
                <div className='col-md-8'>
                  <div className='row'>
                    <div className='col-md-6 mb-3'>
                      <label htmlFor='name' className='form-label'>
                        Pet Name *
                      </label>
                      <input
                        type='text'
                        className='form-control'
                        id='name'
                        name='name'
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder='e.g., Max'
                      />
                    </div>

                    <div className='col-md-6 mb-3'>
                      <label htmlFor='type' className='form-label'>
                        Pet Type *
                      </label>
                      <select
                        className='form-select'
                        id='type'
                        name='type'
                        value={form.type}
                        onChange={handleChange}
                        required
                      >
                        {petTypes.map(type => (
                          <option key={type} value={type}>
                            {type.charAt(0).toUpperCase() + type.slice(1)}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className='row'>
                    <div className='col-md-6 mb-3'>
                      <label htmlFor='breed' className='form-label'>
                        Breed
                      </label>
                      <input
                        type='text'
                        className='form-control'
                        id='breed'
                        name='breed'
                        value={form.breed}
                        onChange={handleChange}
                        placeholder='e.g., Golden Retriever'
                      />
                    </div>

                    <div className='col-md-6 mb-3'>
                      <label htmlFor='age' className='form-label'>
                        Age (years) *
                      </label>
                      <input
                        type='number'
                        className='form-control'
                        id='age'
                        name='age'
                        value={form.age}
                        onChange={handleChange}
                        min='0'
                        max='30'
                        step='0.1'
                        required
                        placeholder='e.g., 2.5'
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Notes Section */}
              <div className='mb-4'>
                <h3 className='h5 mb-3'>Notes</h3>
                <div className='input-group mb-2'>
                  <input
                    type='text'
                    className='form-control'
                    value={currentNote}
                    onChange={e => setCurrentNote(e.target.value)}
                    placeholder='Add a note about your pet'
                  />
                  <button
                    type='button'
                    onClick={addNote}
                    className='btn btn-outline-primary mt-2 rounded'
                  >
                    Add
                  </button>
                </div>

                {form.notes.length > 0 && (
                  <ul className='list-group '>
                    {form.notes.map((note, index) => (
                      <>
                        <li
                          key={index}
                          className='list-group-item d-flex justify-content-between align-items-center'
                        >
                          {note}
                          <button
                            type='button'
                            onClick={() => removeNote(index)}
                            className='btn btn-sm btn-outline-danger w-25'
                          >
                            ×
                          </button>
                        </li>
                      </>
                    ))}
                  </ul>
                )}
              </div>

              {/* Reminders Section */}
              <div className='mb-4'>
                <h3 className='h5 mb-3'>Reminders</h3>
                <div className='input-group mb-2'>
                  <input
                    type='text'
                    className='form-control'
                    value={currentReminder}
                    onChange={e => setCurrentReminder(e.target.value)}
                    placeholder='Add a reminder (e.g., Vet visit on Friday)'
                  />
                  <button
                    type='button'
                    onClick={addReminder}
                    className='btn btn-outline-primary mt-2 rounded'
                  >
                    Add
                  </button>
                </div>

                {form.reminders.length > 0 && (
                  <ul className='list-group'>
                    {form.reminders.map((reminder, index) => (
                      <li
                        key={index}
                        className='list-group-item d-flex justify-content-between align-items-center'
                      >
                        {reminder}
                        <button
                          type='button'
                          onClick={() => removeReminder(index)}
                          className='btn btn-sm btn-outline-danger w-25'
                        >
                          ×
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className='d-grid'>
                <button
                  type='submit'
                  className='btn btn-primary btn-lg'
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span
                        className='spinner-border spinner-border-sm me-2'
                        role='status'
                        aria-hidden='true'
                      ></span>
                      Adding Pet...
                    </>
                  ) : (
                    'Add Pet'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </>
  )
}

export default PetForm
