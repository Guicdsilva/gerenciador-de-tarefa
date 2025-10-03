import { useState } from 'react'
 
function Tarefa(){
    const [tarefas,setTarefas] = useState([
        {
            id:1, 
            nome: 'joao'
        },
        {
            id:2, 
            nome:'pedro'
        },
        {
            id:3, 
            nome:'paulo'
        },
       

    ])
    const [mostrar,setMostrar] = useState(false)
    function listarTarefas(){
     setMostrar(!mostrar)
    
    }
    function deleteTarefa(taId){
     const tar = tarefas.filter((ta)=>{
        return ta.id !== taId
     })
     setTarefas(tar)
    }
return(
    <>
        <h1>Gerenciador de Tarefas</h1>
    <div className='main'>
        <div className='tarefa'>
            <ul>
              {tarefas.map((tarefa) => (
                <li key={tarefa.id}>
                    
                <button className=''>
                  {tarefa.nome}
                </button>
                 <button className='botao-linha'onClick={()=>deleteTarefa(tarefa.id)}>del</button>
                </li>
              ))}
            </ul>
          
        </div>
    </div>
    </>
)
}
export default Tarefa