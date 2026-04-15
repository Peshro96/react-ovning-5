import Card from "./components/Card"

function App() {
  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>

      <h1 >Card komponenter</h1>

      {/* 1 - Användare */}
      <Card title="Användare" bgColor="#dbeafe">
        <p>Namn: Anna Andersson</p>
        <p>Email: anna@hotmail.com</p>
      </Card>

      {/* 2 - Hobby */}
      <Card title="Hobby" bgColor="#dcfce7">
        <p>Min hobby är fotografering och träning.</p>
      </Card>

      {/* 3 - Favoritfilm */}
      <Card title="Favoritfilm" bgColor="#fef3c7">
        <p>Pineapple express</p>
        <button onClick={() => alert('Rolig film!')}>Visa mer</button>
      </Card>
    </div>
  )
}

export default App