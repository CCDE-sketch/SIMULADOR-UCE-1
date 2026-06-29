
const respuestas = {
1:'B',2:'B',3:'B',4:'B',5:'C',6:'A',7:'C',8:'C',9:'D',10:'B',
11:'C',12:'C',13:'C',14:'C',15:'C',16:'B',17:'C',18:'C',19:'D',20:'C',
21:'B',22:'B',23:'D',24:'C',25:'C',26:'B',27:'A',28:'B',29:'C',30:'C'
};

const examen = document.getElementById('examen');

preguntas.forEach(p=>{
 const div=document.createElement('div');
 div.className='question';
 let html=`<p><b>${p.n}. ${p.t}</b></p>`;
 ['A','B','C','D'].forEach((l,i)=>{
   html += `<label><input type="radio" name="${p.n}" value="${l}"> ${p.o[i]}</label><br>`;
 });
 div.innerHTML=html;
 examen.appendChild(div);
});

let tiempo=5400;
setInterval(()=>{
 let m=Math.floor(tiempo/60);
 let s=tiempo%60;
 document.getElementById('timer').textContent =
 String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');
 if(tiempo===0) calificar();
 if(tiempo>0) tiempo--;
},1000);

function calificar(){
 let puntaje=0;
 for(let i=1;i<=30;i++){
   const r=document.querySelector(`input[name="${i}"]:checked`);
   if(r && r.value===respuestas[i]) puntaje++;
 }
 const nota=(puntaje/30*100).toFixed(2);
 document.getElementById('resultado').innerHTML =
 `Estudiante: ${document.getElementById('nombre').value || 'Sin nombre'}<br>
 Puntaje: ${puntaje}/30<br>Calificación: ${nota}%`;
}
window.calificar = calificar;
