import { useState, useEffect, useCallback, useRef } from 'react'
import { COMMENTS_URL, authHeaders } from '../config'
import AddComment from './AddComment'
import CommentList from './CommentList'
import Loading from './Loading'
import ErrorAlert from './ErrorAlert'

const CommentArea = ({ asin }) => {
  const [comments, setComments] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  // tiene sempre l'asin più recente, per scartare risposte arrivate in ritardo
  const currentAsin = useRef(asin)
  currentAsin.current = asin

  const fetchComments = useCallback(async () => {
    setIsLoading(true)
    setErrorMessage('')

    try {
      const response = await fetch(COMMENTS_URL + asin, { headers: authHeaders() })

      if (response.status === 401) {
        throw new Error('Token non valido o scaduto: controlla il file .env')
      }
      if (!response.ok) {
        throw new Error('Impossibile caricare le recensioni')
      }

      const data = await response.json()

      // nel frattempo l'utente ha cliccato un altro libro: ignora
      if (asin !== currentAsin.current) return

      setComments(data)
    } catch (error) {
      setErrorMessage(error.message)
    } finally {
      setIsLoading(false)
    }
  }, [asin])

  // ex componentDidMount + componentDidUpdate
  useEffect(() => {
    if (asin) fetchComments()
  }, [asin, fetchComments])

  const handleDelete = async (commentId) => {
    try {
      const response = await fetch(COMMENTS_URL + commentId, {
        method: 'DELETE',
        headers: authHeaders(),
      })

      if (!response.ok) {
        throw new Error('Non è stato possibile eliminare la recensione')
      }

      fetchComments()
    } catch (error) {
      setErrorMessage(error.message)
    }
  }

  if (!asin) {
    return <p className="text-muted">Seleziona un libro per vederne le recensioni.</p>
  }

  return (
    <div>
      {isLoading && <Loading />}
      {errorMessage && <ErrorAlert message={errorMessage} />}

      <AddComment asin={asin} onCommentAdded={fetchComments} />

      {!isLoading && <CommentList comments={comments} onDelete={handleDelete} />}
    </div>
  )
}

export default CommentArea