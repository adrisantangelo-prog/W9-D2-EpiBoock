import { Row, Col, Form, Button, ButtonGroup } from 'react-bootstrap'

const FilterBar = ({
  searchQuery,
  maxPrice,
  sortBy,
  onSearchChange,
  onPriceChange,
  onSortChange,
}) => {
  return (
    <Row className="mb-3 align-items-end g-3">
      <Col md={8}>
        <Form.Group>
          <Form.Label>Cerca un libro</Form.Label>
          <Form.Control
            type="text"
            placeholder="Titolo..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </Form.Group>
      </Col>

      <Col md={4}>
        <Form.Group>
          <Form.Label>Prezzo massimo</Form.Label>
          <Form.Select
            value={maxPrice}
            onChange={(e) => onPriceChange(e.target.value)}
          >
            <option value="all">Tutti</option>
            <option value="10">Fino a 10 €</option>
            <option value="15">Fino a 15 €</option>
            <option value="20">Fino a 20 €</option>
          </Form.Select>
        </Form.Group>
      </Col>

      <Col xs={12}>
        <ButtonGroup>
          <Button
            variant={sortBy === 'title' ? 'dark' : 'outline-dark'}
            onClick={() => onSortChange('title')}
          >
            Titolo
          </Button>
          <Button
            variant={sortBy === 'priceAsc' ? 'dark' : 'outline-dark'}
            onClick={() => onSortChange('priceAsc')}
          >
            Prezzo ↑
          </Button>
          <Button
            variant={sortBy === 'priceDesc' ? 'dark' : 'outline-dark'}
            onClick={() => onSortChange('priceDesc')}
          >
            Prezzo ↓
          </Button>
        </ButtonGroup>
      </Col>
    </Row>
  )
}

export default FilterBar