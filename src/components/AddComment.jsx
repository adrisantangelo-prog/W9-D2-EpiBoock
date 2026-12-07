import { Component } from 'react'
import { Form, Button, Alert } from 'react-bootstrap'
import { COMMENTS_URL, authHeaders } from '../config'

class AddComment extends Component {
  state = {
    comment: '',
    rate: '1',
    isSending: false,
    success: false,
    errorMessage: '',
  }


  // componentDidUpdate per resettare lo stato del form quando cambia l'asin del libro selezionato
    componentDidUpdate(prevProps) {
    if (prevProps.asin !== this.props.asin) {
      this.setState({ comment: '', rate: '1', success: false, errorMessage: '' })
    }
  }

  handleSubmit = async (e) => {
    e.preventDefault()
    this.setState({ isSending: true, success: false, errorMessage: '' })

    try {
      const response = await fetch(COMMENTS_URL, {
        method: 'POST',
        headers: {
          ...authHeaders(),
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          comment: this.state.comment,
          rate: this.state.rate,
          elementId: this.props.asin,
        }),
      })

      if (response.status === 401) {
        throw new Error('Token non valido o scaduto: controlla il file .env')
      }
      if (!response.ok) {
        throw new Error("Errore durante l'invio della recensione")
      }

      this.setState({ comment: '', rate: '1', success: true })
      this.props.onCommentAdded()
    } catch (error) {
      this.setState({ errorMessage: error.message })
    } finally {
      this.setState({ isSending: false })
    }
  }

  render() {
    return (
      <Form onSubmit={this.handleSubmit} className="mb-3">
        <Form.Group className="mb-2">
          <Form.Label>Recensione</Form.Label>
          <Form.Control
            type="text"
            placeholder="Inserisci qui il testo"
            value={this.state.comment}
            onChange={(e) => this.setState({ comment: e.target.value })}
            required
          />
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Label>Valutazione</Form.Label>
          <Form.Select
            value={this.state.rate}
            onChange={(e) => this.setState({ rate: e.target.value })}
          >
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </Form.Select>
        </Form.Group>

        <Button type="submit" variant="primary" disabled={this.state.isSending}>
          {this.state.isSending ? 'Invio...' : 'Invia'}
        </Button>

        {this.state.success && (
          <Alert variant="success" className="mt-2 mb-0">Recensione inviata!</Alert>
        )}
        {this.state.errorMessage && (
          <Alert variant="danger" className="mt-2 mb-0">{this.state.errorMessage}</Alert>
        )}
      </Form>
    )
  }
}

export default AddComment