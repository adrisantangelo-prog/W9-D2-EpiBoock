import { Component } from 'react'
import { Container, Row } from 'react-bootstrap'
import fantasy from '../Data/fantasy.json'
import SingleBook from './SingleBook'
import FilterBar from './FilterBar'

class AllTheBooks extends Component {
  state = {
    searchQuery: '',
    maxPrice: 'all',
    sortBy: 'none',
  }

  handleSearchChange = (value) => {
    this.setState({ searchQuery: value })
  }

  handlePriceChange = (value) => {
    this.setState({ maxPrice: value })
  }

  handleSortChange = (value) => {
    this.setState({ sortBy: value })
  }

  getVisibleBooks = () => {
    const { searchQuery, maxPrice, sortBy } = this.state

    // 1. filtro per titolo
    let result = fantasy.filter((book) =>
      book.title.toLowerCase().includes(searchQuery.toLowerCase().trim())
    )

    // 2. filtro per prezzo
    if (maxPrice !== 'all') {
      result = result.filter((book) => book.price <= Number(maxPrice))
    }

    // 3. ordinamento
    if (sortBy === 'title') {
      result.sort((a, b) => a.title.localeCompare(b.title))
    } else if (sortBy === 'priceAsc') {
      result.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'priceDesc') {
      result.sort((a, b) => b.price - a.price)
    }

    return result
  }

  render() {
    const books = this.getVisibleBooks()

    return (
      <Container>
        <FilterBar
          searchQuery={this.state.searchQuery}
          maxPrice={this.state.maxPrice}
          sortBy={this.state.sortBy}
          onSearchChange={this.handleSearchChange}
          onPriceChange={this.handlePriceChange}
          onSortChange={this.handleSortChange}
        />

        <p className="text-muted">{books.length} libri trovati</p>

        {books.length === 0 ? (
          <p className="text-center my-5">Nessun libro corrisponde alla ricerca.</p>
        ) : (
          <Row className="g-3">
            {books.map((book) => (
              <SingleBook key={book.asin} book={book} />
            ))}
          </Row>
        )}
      </Container>
    )
  }
}

export default AllTheBooks