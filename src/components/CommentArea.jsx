import { Component } from "react";
import { COMMENTS_URL, authHeaders } from "../config";
import AddComment from "./AddComment";
import CommentList from "./CommentList";
import Loading from "./Loading";
import ErrorAlert from "./ErrorAlert";

class CommentArea extends Component {
  state = {
    comments: [],
    isLoading: false, // al'inizio nessun libro è selezionato
    errorMessage: "",
  };

  componentDidMount() {
    if (this.props.asin) this.fetchComments(); // aggiunto  if (this.props.asin)
  }

  // Nuovo
  componentDidUpdate(prevProps) {
    if (prevProps.asin !== this.props.asin && this.props.asin) {
      this.fetchComments();
    }
  }

  fetchComments = async () => {
    const asin = this.props.asin;
    this.setState({ isLoading: true, errorMessage: "" });

    try {
      const response = await fetch(COMMENTS_URL + asin, {
        headers: authHeaders(),
      });

      if (response.status === 401) {
        throw new Error("Token non valido o scaduto: controlla il file .env");
      }
      if (!response.ok) {
        throw new Error("Impossibile caricare le recensioni");
      }

      const data = await response.json();

      //se nel frattempo l'utente ha cliccato un altro libero, ignora la risposta
      if (asin !== this.props.asin) return;

      this.setState({ comments: data, isLoading: false });
    } catch (error) {
      this.setState({ errorMessage: error.message, isLoading: false });
    }
  };

  handleDelete = async (commentId) => {
    try {
      const response = await fetch(COMMENTS_URL + commentId, {
        method: "DELETE",
        headers: authHeaders(),
      });

      if (!response.ok) {
        throw new Error("Non è stato possibile eliminare la recensione");
      }

      this.fetchComments();
    } catch (error) {
      this.setState({ errorMessage: error.message });
    }
  };

  render() {
    // nessun libro selezionato: messaggio al posto del form
    if (!this.props.asin) {
      return (
        <p className="text-muted">
          Seleziona un libro per vederne le recensioni.
        </p>
      );
    }

    return (
      <div>
        {this.state.isLoading && <Loading />}
        {this.state.errorMessage && (
          <ErrorAlert message={this.state.errorMessage} />
        )}

        <AddComment
          asin={this.props.asin}
          onCommentAdded={this.fetchComments}
        />

        {!this.state.isLoading && (
          <CommentList
            comments={this.state.comments}
            onDelete={this.handleDelete}
          />
        )}
      </div>
    );
  }
}

export default CommentArea;
