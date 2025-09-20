import { createContext, useContext, useState } from "react";

const TarefasContext = createContext();
export const useTarefas = () => useContext(TarefasContext);

export const TarefasProvider = ({ children }) => {
  const [tarefas, setTarefas] = useState([]);
  const [filtro, setFiltro] = useState("todas");

  const adicionarTarefa = (titulo) => {
    setTarefas((prev) => [...prev, { id: Date.now(), titulo, concluida: false }]);
  };

  const alternarConcluida = (id) => {
    setTarefas((prev) =>
      prev.map((t) => (t.id === id ? { ...t, concluida: !t.concluida } : t))
    );
  };

  return (
    <TarefasContext.Provider
      value={{ tarefas, filtro, setFiltro, adicionarTarefa, alternarConcluida }}
    >
      {children}
    </TarefasContext.Provider>
  );
};

