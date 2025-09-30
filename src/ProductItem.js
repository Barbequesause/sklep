export const ProductItem = (props) => {
  return (
    <div
      className="product"
      style={{
        backgroundColor: props.bought ? "#c4f0c5" : "#f5e6ff",
      }}
    >
      <h2
        style={{
            //zeby bylo ladie
          textDecoration: props.bought ? "line-through" : "none",
          color: props.bought ? "green" : "purple",
        }}
      >
        {props.name}
      </h2>
      <button onClick={() => props.buyProduct(props.id)}>
        {props.bought ? "back<-" : "Kupiono"}
      </button>
      <button onClick={() => props.deleteProduct(props.id)}>Usuń</button>
    </div>
  );
};
