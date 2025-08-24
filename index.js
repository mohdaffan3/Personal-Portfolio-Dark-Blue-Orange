let button = document.querySelector(".burger");
let logo = document.querySelector("#leftnav");
let nav = document.querySelector("#navbar");
let navlist = document.querySelector("#rightnav");
let body =document.body;
if(button!=null)
{
    button.addEventListener("click",()=>
{
    navlist.classList.toggle('hidden');
    logo.classList.toggle('hidden');
        
    // nav.classList.toggle('border-b-2');
});
}