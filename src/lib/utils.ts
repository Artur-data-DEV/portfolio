import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function calcularIdade(data: Date): number {
  const dataNascimento = new Date(data);
  const dataAtual = new Date();
  const idade = dataAtual.getFullYear() - dataNascimento.getFullYear();
  const mes = dataAtual.getMonth() - dataNascimento.getMonth();
  const dia = dataAtual.getDate() - dataNascimento.getDate();
  if (mes < 0 || (mes === 0 && dia < 0)) {
    return idade - 1;
  }
  return idade;
}


