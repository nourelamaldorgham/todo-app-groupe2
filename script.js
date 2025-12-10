console.log("To-do App inialisée");
function ajouterTache(){
    const input=document.getElementById("taskInput");
    const texte=input.ariaValueMax.trim();
    
    if(texte!==""){
        const li=document.createElement("li");
        li.textContent=texte;
        document.getElementById("taskList").appendChild(li);
        input.value="";
    }
}
// ajout d'un ecouteur d'event sur le btn
const boutonAjout=document.getElementById("addTaskBtn");
boutonAjout.addEventListener("click",ajouterTache);