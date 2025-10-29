
function Food(props) {
  console.log(props); // ✅ Use props directly
  return (
    <>
      <div className='Cart'>
        <h1>{props.name}</h1>
        <img src={props.img} alt="Burger" />
        <p>{props.type}</p>
        <h5 className="cost">Cost:{props.cost}</h5>
        <p>Hotel{props.Hotel}</p>
        <p>Rating{props.Rting}</p>
      </div>
    </>
  );
}

export default Food;


