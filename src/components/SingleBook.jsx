import { Component } from 'react'
import { Col, Card, Modal } from 'react-bootstrap'
import CommentArea from './CommentArea'

class SingleBook extends Component {
  state = {
    selected: false,
  }

  render() {
    const { book } = this.props

    return (
      <Col xs={12} sm={6} md={4} lg={3}>
        <Card
          className="h-100"
          onClick={() => this.setState({ selected: true })}
          style={{
            cursor: 'pointer',
            border: this.state.selected ? '3px solid red' : undefined,
          }}
        >
          <Card.Img
            variant="top"
            src={book.img}
            style={{ height: '350px', objectFit: 'cover' }}
          />
          <Card.Body>
            <Card.Title className="fs-6">{book.title}</Card.Title>
            <Card.Text>{book.price.toFixed(2)} €</Card.Text>
          </Card.Body>
        </Card>

        <Modal
          show={this.state.selected}
          onHide={() => this.setState({ selected: false })}
          centered
        >
          <Modal.Header closeButton>
            <Modal.Title className="fs-6">Recensioni · {book.title}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <CommentArea asin={book.asin} />
          </Modal.Body>
        </Modal>
      </Col>
    )
  }
}

export default SingleBook