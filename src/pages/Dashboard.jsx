import { AuthContext } from '../context/AuthContext'
import { Link, useNavigate } from 'react-router-dom'
import { FaEdit, FaPaw, FaPlus, FaTrash } from 'react-icons/fa'
import { useEffect, useState, useContext } from 'react'

import API from '../services/api'
import Nav from '../components/nav'
import Footer from '../components/footer'

function Dashboard () {
  const [pets, setPets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { user } = useContext(AuthContext)
  const navigate = useNavigate()

  useEffect(() => {
    fetchPets()
  }, [])

  const fetchPets = async () => {
    try {
      const response = await API.get('/pets/me')
      const petsData = Array.isArray(response.data) ? response.data : []
      setPets(petsData)
    } catch (err) {
      console.error('Failed to fetch pets:', err)
      setError('Failed to load pets. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async petId => {
    if (window.confirm('Are you sure you want to delete this pet?')) {
      try {
        await API.delete(`/pets/${petId}`)
        setPets(pets.filter(pet => pet._id !== petId))
      } catch (err) {
        console.error('Failed to delete pet:', err)
        setError('Failed to delete pet. Please try again.')
      }
    }
  }

  const handleEdit = petId => {
    navigate(`/edit-pet/${petId}`)
  }

  if (loading) {
    return (
      <div className='d-flex justify-content-center align-items-center vh-100'>
        <div className='spinner-border text-primary' role='status'>
          <span className='visually-hidden'>Loading...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div
        className='alert alert-danger mx-auto mt-5'
        style={{ maxWidth: '600px' }}
      >
        {error}
      </div>
    )
  }

  return (
    <>
      {/*Nav  */}
      <Nav />

      <div className='d-flex flex-column min-vh-100'>
        <main className='container my-4 flex-grow-1'>
          <div className='d-flex justify-content-between align-items-center mb-4'>
            <h1 className='mb-0 h2'>Pet Dashboard</h1>
            <Link to='/add-pet' className='btn btn-primary'>
              <FaPlus className='me-1' /> Add New Pet
            </Link>
          </div>

          {pets.length > 0 ? (
            <div className='row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4'>
              {pets.map(pet => (
                <div key={pet._id || pet.id} className='col'>
                  <div className='card h-100 shadow-sm'>
                    <div className='card-header bg-light'>
                      <h5 className='card-title mb-0 text-capitalize'>
                        {pet.name}
                      </h5>
                    </div>
                    <div className='card-body'>
                      <div className='mb-3'>
                        <img
                          src={
                            pet.imageUrl || 'https://via.placeholder.com/300'
                          }
                          alt={pet.name}
                          className='img-fluid rounded'
                          style={{
                            maxHeight: '200px',
                            objectFit: 'cover',
                            width: '100%'
                          }}
                        />
                      </div>
                      <ul className='list-group list-group-flush mb-3'>
                        <li className='list-group-item'>
                          <strong>Type:</strong> {pet?.type || 'N/A'}
                        </li>
                        <li className='list-group-item'>
                          <strong>Breed:</strong> {pet?.breed || 'N/A'}
                        </li>
                        <li className='list-group-item'>
                          <strong>Age:</strong> {pet?.age || 'N/A'}
                        </li>
                        <li className='list-group-item'>
                          <strong>Notes:</strong> {pet?.notes || 'N/A'}
                        </li>
                        <li className='list-group-item'>
                          <strong>Reminder:</strong> {pet?.reminders || 'N/A'}
                        </li>
                        <li className='list-group-item'>
                          <strong>Status:</strong>
                          <span
                            className={`badge ${
                              pet.status === 'available'
                                ? 'bg-success'
                                : 'bg-secondary'
                            } ms-2`}
                          >
                            {pet.status || 'unknown'}
                          </span>
                        </li>
                      </ul>
                      <p className='card-text'>
                        <small className='text-muted'>
                          {pet.description || 'No description available'}
                        </small>
                      </p>
                    </div>
                    <div className='card-footer bg-transparent'>
                      {/* <Link
                      to={`/pets/${pet._id}`}
                      className='btn btn-sm btn-outline-primary me-2'
                    >
                      View Details
                    </Link> */}
                      {user.user?._id !== pet?.ownerId && (
                        <button className='btn btn-sm btn-outline-secondary'>
                          Contact Owner
                        </button>
                      )}
                    </div>
                    {user.user?._id !== pet?.ownerId && (
                      <button className='btn btn-sm btn-outline-secondary'>
                        Contact Owner
                      </button>
                    )}
                    <div className=' card-footer bg-transparent d-flex justify-content-between'>
                      <button
                        onClick={() => handleEdit(pet._id)}
                        className='btn btn-sm btn-outline-primary me-2'
                      >
                        <FaEdit /> Edit
                      </button>
                      <button
                        onClick={() => handleDelete(pet._id)}
                        className='btn btn-sm btn-outline-danger'
                      >
                        <FaTrash /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className='text-center py-5'>
              <div className='display-4 text-muted mb-3'>
                <FaPaw />
              </div>
              <h3>No pets found</h3>
              <p className='text-muted'>Start by adding your first pet</p>
              <Link to='/add-pet' className='btn btn-primary'>
                <FaPlus className='me-1' /> Add Pet
              </Link>
            </div>
          )}
        </main>
      </div>

      {/* Footer */}
      <Footer />
    </>
  )
}

export default Dashboard
