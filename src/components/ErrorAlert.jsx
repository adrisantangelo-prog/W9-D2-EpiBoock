import { Alert } from "react-bootstrap";

const ErrorAlert = ({ message }) => (
    <Alert variant="danger" className="my-2">
        {message}
    </Alert>
)

export default ErrorAlert