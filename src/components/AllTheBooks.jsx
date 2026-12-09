import { useState } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import fantasy from '../Data/fantasy.json'
import SingleBook from './SingleBook'
import FilterBar from './FilterBar'
import CommentArea from './CommentArea'

const AllTheBooks = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [maxPrice, setMaxPrice] = useState('all')
  const [sortBy, setSortBy] = useState('none')
  const [selectedAsin, setSelectedAsin] = useState(null)

  const getVisibleBooks = () => {
    let result = fantasy.filter((book) =>
      book.title.toLowerCase().includes(searchQuery.toLowerCase().trim())
    )

    if (maxPrice !== 'all') {
      result = result.filter((book) => book.price <= Number(maxPrice))
    }

    if (sortBy === 'title') {
      result.sort((a, b) => a.title.localeCompare(b.title))
    } else if (sortBy === 'priceAsc') {
      result.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'priceDesc') {
      result.sort((a, b) => b.price - a.price)
    }

    return result
  }

  const books = getVisibleBooks()

  return (
    <Container>
      <Row>
        <Col md={8}>
          <FilterBar
            searchQuery={searchQuery}
            maxPrice={maxPrice}
            sortBy={sortBy}
            onSearchChange={setSearchQuery}
            onPriceChange={setMaxPrice}
            onSortChange={setSortBy}
          />

          <p className="text-muted">{books.length} libri trovati</p>

          {books.length === 0 ? (
            <p className="text-center my-5">Nessun libro corrisponde alla ricerca.</p>
          ) : (
            <Row className="g-3">
              {books.map((book) => (
                <SingleBook
                  key={book.asin}
                  book={book}
                  selected={book.asin === selectedAsin}
                  onSelect={setSelectedAsin}
                />
              ))}
            </Row>
          )}
        </Col>

        <Col md={4}>
          <div className="sticky-top pt-3">
            <CommentArea asin={selectedAsin} />
          </div>
        </Col>
      </Row>
    </Container>
  )
}

export default AllTheBooks