import React from "react";

function Tarefa({ tarefa, toggleConcluida }) {
  return (
    <div>
      <span style={{ textDecoration: tarefa.concluida ? "line-through" : "none" }}>
        {tarefa.titulo}
      </span>
      <input type="checkbox" checked={tarefa.concluida} onChange={toggleConcluida} />
    </div>
  );
}

export default Tarefa;
