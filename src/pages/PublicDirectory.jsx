import { useEffect, useState } from 'react'
import { Container, Row, Col, Card, Spinner, Alert } from 'react-bootstrap'

import API from '../services/api'
import Nav from '../components/nav'
import Footer from '../components/footer'

function PublicDirectory () {
  const [pets, setPets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    API.get('/pets/all')
      .then(res => {
        const petsData = Array.isArray(res.data) ? res.data : []

        console.log(petsData)
        setPets(petsData)
      })
      .catch(err => {
        console.error('Error fetching pets:', err)
        setError('Failed to load pets. Please try again later.')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  if (loading)
    return (
      <Container
        className='d-flex justify-content-center align-items-center'
        style={{ minHeight: '80vh' }}
      >
        <Spinner animation='border' role='status'>
          <span className='visually-hidden'>Loading pets...</span>
        </Spinner>
      </Container>
    )

  if (error)
    return (
      <Container className='mt-5'>
        <Alert variant='danger'>{error}</Alert>
      </Container>
    )

  return (
    <>
      {/* Nav */}
      <Nav />

      <Container className='py-3'>
        <Row className='mb-4'>
          <Col>
            <h1 className='text-start'>Adoptable Pets</h1>
            <p className='text-start text-muted'>
              Find your perfect furry companion
            </p>
          </Col>
        </Row>

        {pets.length > 0 ? (
          <Row xs={1} sm={2} md={3} lg={4} className='g-4'>
            {pets.map(pet => (
              <Col key={pet._id}>
                <Card className='h-100 shadow-sm'>
                  <Card.Img
                    variant='top'
                    src={
                      pet?.imageUrl ||
                      'https://via.placeholder.com/300x200?text=Pet+Image'
                    }
                    alt={pet?.name}
                    style={{ height: '200px', objectFit: 'cover' }}
                  />
                  <Card.Body>
                    <Card.Title className='text-capitalize'>
                      {pet?.name}
                    </Card.Title>
                    <Card.Text>
                      <span className='badge bg-primary mb-2 '>
                        {pet?.type}
                      </span>
                      <br />
                      <strong>Age:</strong> {pet?.age} years
                      <br />
                      {pet?.breed && (
                        <>
                          <strong>Breed:</strong> {pet?.breed}
                          <br />
                        </>
                      )}
                      {pet?.notes && (
                        <>
                          <strong>Nots:</strong> {pet?.notes}
                        </>
                      )}
                      <br />
                      {pet?.reminders && (
                        <>
                          <strong>Reminder:</strong> {pet?.reminders}
                        </>
                      )}
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        ) : (
          <Row className='justify-content-center'>
            <Col md={8} className='text-center'>
              <div className='p-5 bg-light rounded'>
                <h3>No pets available for adoption right now</h3>
                <p className='text-muted'>
                  Check back later or consider fostering a pet in need.
                </p>
              </div>
            </Col>
          </Row>
        )}
      </Container>

      {/* Footer */}
      <Footer />
    </>
  )
}

export default PublicDirectory
