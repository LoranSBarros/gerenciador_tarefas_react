import React from "react";
import Tarefa from "./Tarefa";
import { useTarefas } from "./context/TarefasContext";

function ListaDeTarefas() {
  const { tarefas, filtro, alternarConcluida } = useTarefas();

  const tarefasFiltradas = tarefas.filter((t) =>
    filtro === "todas" ? true : filtro === "concluidas" ? t.concluida : !t.concluida
  );

  return tarefasFiltradas.map((t) => (
    <Tarefa key={t.id} tarefa={t} toggleConcluida={() => alternarConcluida(t.id)} />
  ));
}

export default ListaDeTarefas;
