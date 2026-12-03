import { ListGroup, Badge, Button } from "react-bootstrap";
import createUtilityClassName from "react-bootstrap/esm/createUtilityClasses";

const SingleComment = ({ comment, onDelete }) => (
    <ListGroup.Item className="d-flex align-items-center gap-2">
        <Badge bg="warning" text="dark">{comment.rate}</Badge>
        <span className="flex-grow-1">{comment.comment}</span>
        <Button
          variant="outline-danger"
          size="sm"
          onClick={() => onDelete(comment._id)} 
        >
          Elimina
        </Button>
    </ListGroup.Item>
)

export default SingleComment