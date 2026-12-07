import { Col, Card } from 'react-bootstrap'

const SingleBook = ({ book, selected, onSelect }) => {
  return (
    <Col xs={12} sm={6} lg={4}>
      <Card
        className={`h-100 ${selected ? 'border-danger border-3' : ''}`}
        style={{ cursor: 'pointer' }}
        onClick={() => onSelect(book.asin)}
      >
        <Card.Img
          variant="top"
          src={book.img}
          alt={book.title}
          style={{ height: 300, objectFit: 'cover' }}
        />
        <Card.Body>
          <Card.Title className="fs-6">{book.title}</Card.Title>
          <Card.Text>{book.price.toFixed(2)} €</Card.Text>
        </Card.Body>
      </Card>
    </Col>
  )
}

export default SingleBook





