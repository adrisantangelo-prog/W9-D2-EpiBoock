import { Component } from 'react'
import { Container, Row, Col, Card, Button } from 'react-bootstrap'
import fantasy from '../Data/fantasy.json'

class AllTheBooks extends Component {
  state = {
    books: fantasy,
  }

  sortByTitle = () => {
    const sorted = [...this.state.books].sort((a, b) =>
      a.title.localeCompare(b.title)
    )
    this.setState({ books: sorted })
  }

  sortByPriceAsc = () => {
    const sorted = [...this.state.books].sort((a, b) => a.price - b.price)
    this.setState({ books: sorted })
  }

  sortByPriceDesc = () => {
    const sorted = [...this.state.books].sort((a, b) => b.price - a.price)
    this.setState({ books: sorted })
  }

  render() {
    return (
      <Container>
        <div className="d-flex justify-content-center gap-2 mb-4">
          <Button variant="dark" onClick={this.sortByTitle}>
            Titolo
          </Button>
          <Button variant="dark" onClick={this.sortByPriceAsc}>
            Prezzo ↑
          </Button>
          <Button variant="dark" onClick={this.sortByPriceDesc}>
            Prezzo ↓
          </Button>
        </div>

        <Row className="g-3">
          {this.state.books.map((book) => (
            <Col xs={12} sm={6} md={4} lg={3} key={book.asin}>
              <Card className="h-100">
                <Card.Img
                  variant="top"
                  src={book.img}
                  style={{ height: '350px', objectFit: 'cover' }}
                />
                <Card.Body>
                  <Card.Title className="fs-6">{book.title}</Card.Title>
                  <Card.Text>{book.price} €</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    )
  }
}

export default AllTheBooks