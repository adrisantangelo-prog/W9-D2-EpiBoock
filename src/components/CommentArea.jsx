import { Component } from 'react'
import { COMMENTS_URL, authHeaders } from '../config'
import AddComment from './AddComment'
import CommentList from './CommentList'
import Loading from './Loading'
import ErrorAlert from './ErrorAlert'

class CommentArea extends Component {
  state = {
    comments: [],
    isLoading: true,
    errorMessage: '',
  }

  componentDidMount() {
    this.fetchComments()
  }

  fetchComments = async () => {
    try {
      const response = await fetch(COMMENTS_URL + this.props.asin, {
        headers: authHeaders(),
      })

      if (response.status === 401) {
        throw new Error('Token non valido o scaduto: controlla il file .env')
      }
      if (!response.ok) {
        throw new Error('Impossibile caricare le recensioni')
      }

      const data = await response.json()
      this.setState({ comments: data, isLoading: false, errorMessage: '' })
    } catch (error) {
      this.setState({ errorMessage: error.message, isLoading: false })
    }
  }

  handleDelete = async (commentId) => {
    try {
      const response = await fetch(COMMENTS_URL + commentId, {
        method: 'DELETE',
        headers: authHeaders(),
      })

      if (!response.ok) {
        throw new Error('Non è stato possibile eliminare la recensione')
      }

      this.fetchComments()
    } catch (error) {
      this.setState({ errorMessage: error.message })
    }
  }

  render() {
    return (
      <div>
        <AddComment asin={this.props.asin} onCommentAdded={this.fetchComments} />

        <h6>Recensioni</h6>
        {this.state.errorMessage && <ErrorAlert message={this.state.errorMessage} />}
        {this.state.isLoading ? (
          <Loading />
        ) : (
          <CommentList comments={this.state.comments} onDelete={this.handleDelete} />
        )}
      </div>
    )
  }
}

export default CommentArea