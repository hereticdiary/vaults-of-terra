const pages=[...document.querySelectorAll(".page")];
const mainButtons=[...document.querySelectorAll(".nav-main")];
const subButtons=[...document.querySelectorAll(".nav-sub button")];
const heading=document.getElementById("heading");
const crumb=document.getElementById("crumb");
const titles={
 overview:"Досье трилогии","terra-portrait":"Лицо Святой Терры","terra-depths":"Нижние уровни",sanguinala:"Праздник Сангвиналы",
 crowl:"Эразм Кроул",spinoza:"Люче Спиноза",rev:"Мальдо Рев",hazad:"Ниир Хазад",gorghius:"Горгий",others:"Другие фигуранты",
 "false-angel":"Ложный Ангел","golden-throne":"Золотой Трон","hollow-mountain":"Полая гора и Астрономикон",rift:"Кадия и Великий разлом",stories:"Сопутствующие рассказы",spoilers:"Засекреченные данные"
};
function showPage(id){
  if(!document.getElementById(id)) return;
  pages.forEach(p=>p.classList.toggle("active",p.id===id));
  [...mainButtons,...subButtons].forEach(b=>b.classList.toggle("active",b.dataset.page===id));
  heading.textContent=titles[id]||"Архивная запись";
  crumb.textContent=(titles[id]||"Архивная запись").toLocaleUpperCase("ru-RU");
  if(id!=="overview"){
    const group=subButtons.find(b=>b.dataset.page===id)?.closest(".nav-group");
    if(group){const submenu=group.querySelector(".nav-sub");submenu.classList.add("open");group.querySelector(".nav-main").setAttribute("aria-expanded","true");}
  }
  window.scrollTo({top:0,behavior:"smooth"});
}
mainButtons.forEach(button=>{
  if(button.dataset.page) button.addEventListener("click",()=>showPage(button.dataset.page));
  if(button.dataset.toggle) button.addEventListener("click",()=>{
    const submenu=document.getElementById("group-"+button.dataset.toggle);
    const open=!submenu.classList.contains("open");
    submenu.classList.toggle("open",open);
    button.setAttribute("aria-expanded",String(open));
  });
});
subButtons.forEach(button=>button.addEventListener("click",()=>showPage(button.dataset.page)));
document.querySelectorAll(".book-card").forEach(button=>button.addEventListener("click",()=>showPage(button.dataset.page)));
