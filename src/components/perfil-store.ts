"use client";

import { useSyncExternalStore } from "react";
import type { Perfil } from "@/data/perfil";

/**
 * O perfil escolhido ("dev" ou "suporte") vive no atributo data-perfil do <html>.
 * Um script no <head> aplica esse atributo antes da página pintar (a partir de
 * ?perfil= na URL ou da última escolha salva), então o CSS já mostra o conteúdo
 * certo sem piscar. Este módulo só sincroniza os componentes React com ele.
 */

const EVENTO = "perfil-change";

function ler(): Perfil {
  return document.documentElement.dataset.perfil === "suporte" ? "suporte" : "dev";
}

function inscrever(callback: () => void) {
  window.addEventListener(EVENTO, callback);
  return () => window.removeEventListener(EVENTO, callback);
}

export function usePerfil(): Perfil {
  return useSyncExternalStore(inscrever, ler, () => "dev");
}

export function definirPerfil(perfil: Perfil) {
  document.documentElement.dataset.perfil = perfil;
  try {
    localStorage.setItem("perfil", perfil);
  } catch {
    /* navegação privada sem storage: segue sem salvar */
  }
  const url = new URL(window.location.href);
  url.searchParams.set("perfil", perfil);
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event(EVENTO));
}
