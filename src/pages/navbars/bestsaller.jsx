
function Bestsaller(){
    return (
//      <section className="best-sellers">
//   <h2 className="best-sellers__title">Featured Luxury Homes</h2>
//   <div className="best-sellers__carousel">
//     <div className="product-card">
//       <img
//         src="https://images.unsplash.com/photo-1544984243-ec57ea16fe25?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bHV4dXJ5JTIwaG91c2V8ZW58MHx8MHx8fDA%3D"
//         alt="Luxury Villa with Pool"
//       />
//       <h4>Oceanfront Villa</h4>
//       <p>$4,500,000 · Miami</p>
//     </div>
//     <div className="product-card">
//       <img
//         src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80"
//         alt="Modern Mansion"
//       />
//       <h4>Modern Mansion</h4>
//       <p>$7,200,000 · Beverly Hills</p>
//     </div>
//     <div className="product-card">
//       <img
//         src="https://images.unsplash.com/photo-1531971589569-0d9370cbe1e5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bHV4dXJ5JTIwaG91c2V8ZW58MHx8MHx8fDA%3D"
//         alt="Mountain Retreat"
//       />
//       <h4>Mountain Retreat</h4>
//       <p>$3,900,000 · Aspen</p>
//     </div>
//     <div className="product-card">
//       <img
//         src="https://images.unsplash.com/photo-1613977257363-707ba9348227?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bHV4dXJ5JTIwaG91c2V8ZW58MHx8MHx8fDA%3D"
//         alt="Glass House"
//       />
//       <h4>Glass House</h4>
//       <p>$6,800,000 · New York</p>
//     </div>
//   </div>
// </section>
<section className="best-sellers">
  <h2 className="best-sellers__title">Featured Luxury Homes</h2>
  <div className="best-sellers__grid">
    <div className="product-card">
      <div className="image-wrapper">
        <img
        src="https://images.unsplash.com/photo-1531971589569-0d9370cbe1e5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bHV4dXJ5JTIwaG91c2V8ZW58MHx8MHx8fDA%3D"
        alt="Mountain Retreat"
      />
        <div className="overlay">
          <h4>Oceanfront Villa</h4>
          <p>$4,500,000 · Miami</p>
        </div>
      </div>
    </div>
    <div className="product-card">
      <div className="image-wrapper">
       <img
        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80"
        alt="Modern Mansion"
      />
        <div className="overlay">
          <h4>Modern Mansion</h4>
          <p>$7,200,000 · Beverly Hills</p>
        </div>
      </div>
    </div>
    <div className="product-card">
      <div className="image-wrapper">
        <img
        src="https://images.unsplash.com/photo-1531971589569-0d9370cbe1e5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bHV4dXJ5JTIwaG91c2V8ZW58MHx8MHx8fDA%3D"
        alt="Mountain Retreat"
      />
        <div className="overlay">
          <h4>Mountain Retreat</h4>
          <p>$3,900,000 · Aspen</p>
        </div>
      </div>
    </div>
    <div className="product-card">
      <div className="image-wrapper">
        <img
        src="https://images.unsplash.com/photo-1544984243-ec57ea16fe25?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="Glass House"
      />
        <div className="overlay">
          <h4>Glass House</h4>
          <p>$6,800,000 · New York</p>
        </div>
      </div>
    </div>
  </div>
</section>

    )
}
 export default Bestsaller;
 