const NUM="5586988627504";
const wa=t=>`https://wa.me/${NUM}?text=${encodeURIComponent(t)}`;
// Para trocar a foto de um produto, preencha o campo img com o caminho da imagem.
const P=[
{n:"Buquê Aurora",p:"140,00",c:"Buquês",d:"Rosas de cetim em tons de rosa e creme.",img:""},
{n:"Buquê Luxo Amor Intenso",p:"180,00",c:"Buquês",d:"Com 8 Ferrero Rocher.",img:""},
{n:"Buquê Encanto Vermelho Ferrero Rocher",p:"76,00",c:"Buquês",d:"Rosas vermelhas com Ferrero Rocher.",img:""},
{n:"Buquê Encanto Vermelho",p:"55,00",c:"Buquês",d:"Buquê vermelho com laço.",img:""},
{n:"Buquê Doce Amor",p:"30,00",c:"Mimos",d:"Buquê de bombons, ideal para presentear.",img:""},
{n:"Coração Doce Amor",p:"30,00",c:"Mimos",d:"Coração transparente com bombons.",img:""},
{n:"Cone Buquê Artesanal",p:"35,50",c:"Buquês",d:"Cone artesanal com rosa e laço.",img:""},
{n:"Caixa Presente",p:"197,00",c:"Caixas e cestas",d:"Caixa com pelúcia, doces e mimos.",img:""},
{n:"Especial Dia das Mães",p:"130,00",c:"Caixas e cestas",d:"Pelúcia, caneca e doces.",img:""},
{n:"Caneca Sortida Especial Dia das Mães",p:"35,00",c:"Mimos",d:"Caneca com rosa e doces.",img:""}
];
document.getElementById("grid").innerHTML=P.map(x=>`<article class="card"><div class="ph">${x.img?`<img src="${x.img}" alt="${x.n}" loading="lazy">`:"Foto em breve"}</div><div class="b"><span class="tag">${x.c}</span><h3>${x.n}</h3><div class="d">${x.d}</div><div class="p">R$ ${x.p}</div><a class="ask" href="${wa("Olá! Tenho interesse no produto: "+x.n+" (R$ "+x.p+"). Pode me ajudar?")}" target="_blank" rel="noopener">Pedir no WhatsApp</a></div></article>`).join("");
document.querySelectorAll("[data-wa]").forEach(a=>{a.href=wa("Olá! Vim pelo site da Jhully Maison e gostaria de fazer uma encomenda.");a.target="_blank";a.rel="noopener"});