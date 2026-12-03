/**
 * Script inline do <head>: aplica data-perfil no <html> antes do primeiro paint,
 * a partir de ?perfil=dev|suporte na URL ou da última escolha salva.
 * Fica fora do módulo "use client" para o layout (servidor) receber a string.
 */
export const scriptPerfilInicial = `(function(){try{var d=document.documentElement;var q=new URLSearchParams(location.search).get('perfil');var p=(q==='dev'||q==='suporte')?q:localStorage.getItem('perfil');if(p==='dev'||p==='suporte'){d.dataset.perfil=p;}}catch(e){}})();`;
