window.onload = ()=>{document.querySelector("button").addEventListener("click",()=>{
  document.body.classList.remove("artzy");
  setTimeout(()=>{
    document.body.classList.add("artzy");
  },250);
})};