import React, { useState } from "react";
import { TarefasProvider, useTarefas } from "./context/TarefasContext";
import ListaDeTarefas from "./ListaDeTarefas";

function AppContent() {
  const { adicionarTarefa, setFiltro } = useTarefas();
  const [titulo, setTitulo] = useState("");

  const handleAdicionar = () => {
    if (titulo) {
      adicionarTarefa(titulo);
      setTitulo("");
    }
  };

  return (
    <div>
      <h1>Gerenciador de Tarefas</h1>
      <input value={titulo} onChange={(e) => setTitulo(e.target.value)} />
      <button onClick={handleAdicionar}>adicionar</button>
      <div>
        <button onClick={() => setFiltro("todas")}>todas</button>
        <button onClick={() => setFiltro("concluidas")}>concluidas</button>
        <button onClick={() => setFiltro("pendentes")}>Pendentes</button>
      </div>
      <ListaDeTarefas />
    </div>
  );
}

function App() {
  return (
    <TarefasProvider>
      <AppContent />
    </TarefasProvider>
  );
}

export default App;
