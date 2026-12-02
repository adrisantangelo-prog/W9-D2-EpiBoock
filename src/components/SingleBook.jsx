import { Col, Card } from "react-bootstrap";


const SingleBook = ({ book }) => {
    return(
            <Col xs={12} sm={6} md={4} lg={3}>
              <Card className="h-100">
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
            </Col>        
    )
}

export default SingleBook