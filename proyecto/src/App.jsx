import './App.css'

function App() {
  return (
    <div className="app-container">
      {/* Encabezado con logo y nombre */}
      <header className="header">
        <img 
          src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/13/fe/e6/c6/marche-de-flacq.jpg?w=900&h=500&s=1"
          alt="Supermercado Logo"
          style={{ width: '100%', maxHeight: '700px', objectFit: 'cover'  }}
          className="logo"
        />
        <h1 style={{ color: "red" }}>Supermercado MerkRapido</h1>
      </header>

      {/* Sección de productos */}
      <section id="productos">
        <h2 className="titulo-productos">Productos destacados</h2>
        <div className="contenedor-productos"
        style={{ 
      display: 'flex', 
      flexWrap: 'wrap',   // permite que salten a otra fila si no caben
      gap: '20px',        // espacio entre productos
      justifyContent: 'center' // centra los productos
    }}
>
          <div className="producto"  style={{ textAlign: 'center', width: '180px' }}>
>
            <img src="https://cdn.pixabay.com/photo/2018/07/11/02/14/apples-3530109_1280.jpg" alt="Manzanas frescas" 
            style={{ width: '300px', height: 'auto' }} 
              />
            <h3>Manzanas</h3>
            <p>$2.500 / Kg</p>
          </div>

          <div className="producto">
            <img src="https://jumbocolombiaio.vtexassets.com/arquivos/ids/434925/7702129003551.jpg?v=638019715737030000" alt="Leche entera"
            style={{ width: '300px', height: 'auto' }}  />
            <h3>Leche</h3>
            <p>$3.000 / Litro</p>
          </div>

          <div className="producto">
            <img src="https://jumbocolombiaio.vtexassets.com/arquivos/ids/195419/7702552000516.jpg?v=637814059012030000" 
            alt="Arroz" style={{ width: '300px', height: 'auto' }} />
            <h3>Arroz</h3>
            <p>$4.500 / Kg</p>
          </div>

          <div className="producto">
            <img src="https://colsubsidiogrocery.vtexassets.com/arquivos/ids/179527-600-600?v=638339324397130000&width=600&height=600&aspect=true" alt="Aceite"
            style={{ width: '300px', height: 'auto' }}  />
            <h3>Aceite</h3>
            <p>$21.000 / 3000ml</p>
          </div>

          <div className="producto">
            <img src="http://www.joysoluciones.com/wp-content/uploads/2018/07/frijol.jpg" alt="Frijol"
            style={{ width: '300px', height: 'auto' }}  />
            <h3>Frijol</h3>
            <p>$8.000 / Kg</p>
          </div>

          <div className="producto">
            <img src="https://a1.soysuper.com/204a2c0a4236be44fb20602902f4e7d9.1500.0.0.0.wmark.bb9b462d.jpg" alt="Lenteja"
            style={{ width: '300px', height: 'auto' }}  />
            <h3>Lenteja</h3>
            <p>$7.000 / Kg</p>
          </div>

          <div className="producto">
            <img src="https://quesoslaricura.com/wp-content/uploads/quesos-la-ricura-Colombian-Cheese-14-Oz..jpg" alt="Queso"
            style={{ width: '300px', height: 'auto' }}  />
            <h3>Queso</h3>
            <p>$10.000 / Kg</p>
          </div>
        </div>
      </section>

      {/* Mensaje de bienvenida */}
      <main className="main-content">
        <p style={{ color: "blue" }}>¡Bienvenido a tu supermercado de confianza!</p>
        <p style={{ color: "blue" }}>Encuentra productos frescos, ofertas y mucho más.</p>
      </main>

      {/* Pie de página */}
      <footer className="footer">
        <p style={{ color: "black" }}>© 2026 Supermercado MerkRapido</p>
      </footer>
    </div>
  )
}

export default App