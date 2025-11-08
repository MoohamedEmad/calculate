const display = document.getElementById('display');
function addCharToDisplay(cahr){
    display.value+=cahr;
}
function delateall(){
    display.value='';
}
function displaylast(){
    display.value=display.value.slice(0,-1);
}
function calculate(){
   display.value= eval(display.value);

}


//new project

const input = document.getElementById("inp");
const add = document.getElementById('add');
const List = document.getElementById('List');
let aray=JSON.parse(localStorage.getItem("tasks"));

function add(){
    if(input.value.trim()){
        aray.push({text: input.value , done: false});
        input.value='';
          localStorage.setItem( "tasks",JSON.stringify(aray));
    }}
     function isdone(ind){
        aray[ind].done=!aray[ind].done;
        print();//tochang the local storege
    }
    function print(){
        List.innerHTML=''
        aray.forEach((element,index) => {
           const li= document.createElement('li');
           li.textContent=element.text;
           List.appendChild(li);
           
           //اريد عن الضغط على المهمة تنشطب يصيرخط بنصها 
           li.onclick = () => isdone(index);
           if(element.done){
           li.classList.add("done")
           }

        });
      
    }
    

// change the done from false to true
   
    print()