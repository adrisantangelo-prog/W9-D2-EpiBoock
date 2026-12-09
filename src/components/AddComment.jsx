import { useState, useEffect } from 'react'
import { Form, Button, Alert } from 'react-bootstrap'
import { COMMENTS_URL, authHeaders } from '../config'

const AddComment = ({ asin, onCommentAdded }) => {
  const [comment, setComment] = useState('')
  const [rate, setRate] = useState('1')
  const [isSending, setIsSending] = useState(false)
  const [success, setSuccess] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  // ex componentDidUpdate: svuota il form quando cambi libro
  useEffect(() => {
    setComment('')
    setRate('1')
    setSuccess(false)
    setErrorMessage('')
  }, [asin])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSending(true)
    setSuccess(false)
    setErrorMessage('')

    try {
      const response = await fetch(COMMENTS_URL, {
        method: 'POST',
        headers: {
          ...authHeaders(),
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ comment, rate, elementId: asin }),
      })

      if (response.status === 401) {
        throw new Error('Token non valido o scaduto: controlla il file .env')
      }
      if (!response.ok) {
        throw new Error("Errore durante l'invio della recensione")
      }

      setComment('')
      setRate('1')
      setSuccess(true)
      onCommentAdded()
    } catch (error) {
      setErrorMessage(error.message)
    } finally {
      setIsSending(false)
    }
  }

  return (
    <Form onSubmit={handleSubmit} className="mb-3">
      <Form.Group className="mb-2">
        <Form.Label>Recensione</Form.Label>
        <Form.Control
          type="text"
          placeholder="Inserisci qui il testo"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          required
        />
      </Form.Group>

      <Form.Group className="mb-2">
        <Form.Label>Valutazione</Form.Label>
        <Form.Select value={rate} onChange={(e) => setRate(e.target.value)}>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
        </Form.Select>
      </Form.Group>

      <Button type="submit" variant="primary" disabled={isSending}>
        {isSending ? 'Invio...' : 'Invia'}
      </Button>

      {success && <Alert variant="success" className="mt-2 mb-0">Recensione inviata!</Alert>}
      {errorMessage && <Alert variant="danger" className="mt-2 mb-0">{errorMessage}</Alert>}
    </Form>
  )
}

export default AddComment