const NUM="5586988627504";
const wa=t=>`https://wa.me/${NUM}?text=${encodeURIComponent(t)}`;
// Para trocar a foto de um produto, preencha o campo img com o caminho da imagem.
const P=[
{n:"Buquê Aurora",p:"140,00",c:"Buquês",d:"Buquê delicado de rosas de cetim em rosa e creme, montado à mão.",img:"img/produtos/buque-aurora.jpg"},
{n:"Buquê Luxo Amor Intenso",p:"180,00",c:"Buquês",d:"Rosas de cetim cor de vinho, 8 Ferrero Rocher e 16 Bis em um buquê marcante.",img:"img/produtos/buque-luxo-amor-intenso.jpg"},
{n:"Buquê Encanto Vermelho Ferrero Rocher",p:"76,00",c:"Buquês",d:"Rosas de cetim vermelhas ao redor de bombons Ferrero Rocher, com embalagem vermelha.",img:"img/produtos/buque-encanto-vermelho-ferrero-rocher.jpg"},
{n:"Buquê Encanto Vermelho",p:"55,00",c:"Buquês",d:"Rosas vermelhas de cetim com bombons Ouro Branco, embalagem vermelha e laço.",img:"img/produtos/buque-encanto-vermelho.jpg"},
{n:"Buquê Doce Amor",p:"30,00",c:"Mimos",d:"Buquê fino de bombons Sonho de Valsa e Ouro Branco, com rosa de cetim e laço vermelho.",img:"img/produtos/buque-doce-amor.jpg"},
{n:"Coração Doce Amor",p:"30,00",c:"Mimos",d:"Embalagem em formato de coração com bombons Sonho de Valsa e florzinhas secas.",img:"img/produtos/coracao-doce-amor.jpg"},
{n:"Cone Buquê Artesanal",p:"35,50",c:"Buquês",d:"Cone artesanal com bombons Sonho de Valsa, rosa de cetim vermelha e laço.",img:"img/produtos/cone-buque-artesanal.jpg"},
{n:"Caixa Presente",p:"197,00",c:"Caixas e cestas",d:"Caixa surpresa com pelúcia, chocolates, sabonetes e outros mimos.",img:"img/produtos/caixa-presente.jpg"},
{n:"Especial Dia das Mães",p:"130,00",c:"Caixas e cestas",d:"Cesta para a mamãe com pelúcia, caneca personalizada e chocolates.",img:"img/produtos/especial-dia-das-maes.jpg"},
{n:"Caneca Sortida Especial Dia das Mães",p:"35,00",c:"Mimos",d:"Caneca \"Mãe melhor do mundo\" com rosa e bombons Sonho de Valsa.",img:"img/produtos/caneca-sortida-dia-das-maes.jpg"}
];
document.getElementById("grid").innerHTML=P.map(x=>`<article class="card"><div class="ph">${x.img?`<img src="${x.img}" alt="${x.n}" loading="lazy">`:"Foto em breve"}</div><div class="b"><span class="tag">${x.c}</span><h3>${x.n}</h3><div class="d">${x.d}</div><div class="p">R$ ${x.p}</div><a class="ask" href="${wa("Olá! Tenho interesse no produto: "+x.n+" (R$ "+x.p+"). Pode me ajudar?")}" target="_blank" rel="noopener">Pedir no WhatsApp</a></div></article>`).join("");
document.querySelectorAll("[data-wa]").forEach(a=>{a.href=wa("Olá! Vim pelo site da Jhully Maison e gostaria de fazer uma encomenda.");a.target="_blank";a.rel="noopener"});
(()=>{const b=document.querySelectorAll(".depo .zoom");if(!b.length)return;
const o=document.createElement("div");o.className="lightbox";o.hidden=true;o.innerHTML='<img alt=""><button type="button" aria-label="Fechar">&times;</button>';document.body.appendChild(o);
const im=o.querySelector("img");
const close=()=>{o.hidden=true;document.body.style.overflow=""};
b.forEach(x=>x.addEventListener("click",()=>{im.src=x.dataset.full;im.alt=x.querySelector("img").alt;o.hidden=false;document.body.style.overflow="hidden"}));
o.addEventListener("click",close);
document.addEventListener("keydown",e=>{if(e.key==="Escape")close()});})();
