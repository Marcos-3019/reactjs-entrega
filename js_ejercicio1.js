function App(){const [color,setColor]=React.useState("#ffffff");function change(){const hex="#"+Math.floor(Math.random()*16777215).toString(16).padStart(6,"0");setColor(hex)}React.useEffect(()=>{document.body.style.backgroundColor=color;return()=>{document.body.style.backgroundColor=""}},[color]);return <main className="container"><a className="back" href="index.html">← Volver al índice</a><section className="panel"><h1>Cambiador de color</h1><p className="subtitle">Pulsa el botón para generar un color aleatorio.</p><button onClick={change}>Cambiar color</button><div className="result">Color actual: <strong>{color}</strong></div></section></main>}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
