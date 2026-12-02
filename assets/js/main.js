// Menú móvil y formulario de contacto.
// EDITAR: coloca aquí el correo real que recibirá las consultas.
const CONTACT_EMAIL = "contacto@tudominio.com";
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
toggle?.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle?.setAttribute("aria-expanded","false");}));
document.querySelector("#year").textContent=new Date().getFullYear();
document.querySelector("#contact-form")?.addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.currentTarget);const body=encodeURIComponent(`Nombre: ${f.get("nombre")}\nCorreo: ${f.get("correo")}\n\nMensaje:\n${f.get("mensaje")}`);location.href=`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Consulta sobre JUNTA YA")}&body=${body}`;});
