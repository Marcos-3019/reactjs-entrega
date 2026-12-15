function App(){const [clicks,setClicks]=React.useState(0);return <main className="container"><a className="back" href="index.html">← Volver al índice</a><section className="panel"><h1>Contador de clics</h1><p className="subtitle">Cada pulsación suma uno al contador.</p><div className="big-number">Clics: {clicks}</div><button onClick={()=>setClicks(c=>c+1)}>Contar clics</button><button className="secondary" onClick={()=>setClicks(0)}>Reiniciar</button></section></main>}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
