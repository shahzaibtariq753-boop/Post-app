let posts = JSON.parse(localStorage.getItem('posts')) || [];

function save(){
  localStorage.setItem('posts', JSON.stringify(posts));
}

function addPost(){
  const title = document.getElementById('title').value;
  const content = document.getElementById('content').value;

  if(!title || !content) return alert('Fill all fields');

  posts.unshift({
    id: Date.now(),
    title,
    content
  });

  save();
  render();

  document.getElementById('title').value='';
  document.getElementById('content').value='';
}

function deletePost(id){
  posts = posts.filter(p=>p.id!==id);
  save();
  render();
}


function editPost(id){
  const p = posts.find(p=>p.id===id);

  const t = prompt('Edit title',p.title);
  const c = prompt('Edit content',p.content);

  if(t && c){
    p.title = t;
    p.content = c;
    save();
    render();
  }
}

function render(){
  const container = document.getElementById('posts');
  container.innerHTML='';

  posts.forEach(p=>{
    const div = document.createElement('div');
    div.className='card';

    div.innerHTML = `
      <h3>${p.title}</h3>
      <p>${p.content}</p>
      <div>
        <button class="btn-edit" onclick="editPost(${p.id})">Edit</button>
        <button class="btn-danger" onclick="deletePost(${p.id})">Delete</button>
      </div>
    `;

    container.appendChild(div);
  });
}

render();