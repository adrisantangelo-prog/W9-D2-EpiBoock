const Welcome = (props) => {
  return (
    <div className="bg-light text-center py-5 mb-4 rounded">
      <h1>{props.title}</h1>
      <p className="text-muted mb-0">{props.subtitle}</p>
    </div>
  )
}

export default Welcome