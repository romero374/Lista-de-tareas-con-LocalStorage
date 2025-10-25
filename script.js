const listaEl = document.getElementById('lista');
const input = document.getElementById('tareaInput');
const addBtn = document.getElementById('add');

let tareas = JSON.parse(localStorage.getItem('tareas')) || [];

function guardar(){
  localStorage.setItem('tareas', JSON.stringify(tareas));
}

function render(){
  listaEl.innerHTML = '';
  tareas.forEach((t, i)=>{
    const li = document.createElement('li');
    const span = document.createElement('span');
    span.textContent = t.text;
    if(t.done) span.classList.add('completed');
    span.addEventListener('click', ()=> {
      tareas[i].done = !tareas[i].done; guardar(); render();
    });
    const del = document.createElement('button');
    del.textContent = 'Eliminar';
    del.addEventListener('click', ()=> { tareas.splice(i,1); guardar(); render(); });
    li.appendChild(span); li.appendChild(del); listaEl.appendChild(li);
  });
}
addBtn.addEventListener('click', ()=>{
  const val = input.value.trim(); if(!val) return;
  tareas.push({text:val, done:false});
  input.value=''; guardar(); render();
});
render();
