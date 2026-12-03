import { ListGroup } from 'react-bootstrap'
import SingleComment from './SingleComment'

const CommentList = ({ comments, onDelete }) => {
  if (comments.length === 0) {
    return <p className="text-muted">Ancora nessuna recensione. Scrivi la prima!</p>
  }

  return (
    <ListGroup>
      {comments.map((c) => (
        <SingleComment key={c._id} comment={c} onDelete={onDelete} />
      ))}
    </ListGroup>
  )
}

export default CommentList