import { API_BASE } from "../config";
import type { Beer, FormatItem, TypeItem } from "../domain/types";
import { fetchJson } from "./client";

export function getBeers(): Promise<Beer[]> {
  return fetchJson<Beer[]>(`${API_BASE}/beers`);
}

export function getTypes(): Promise<TypeItem[]> {
  return fetchJson<TypeItem[]>(`${API_BASE}/types`);
}

export function getFormats(): Promise<FormatItem[]> {
  return fetchJson<FormatItem[]>(`${API_BASE}/formats`);
}

export async function createStock(payload: {
  idType: number;
  idFormat: number;
  quantite: number;
}): Promise<void> {
  await fetch(`${API_BASE}/beers`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export async function deleteStock(id: number): Promise<void> {
  await fetch(`${API_BASE}/beers/${id}`, { method: "DELETE" });
}

export async function createType(payload: {
  libelle: string;
  description: string;
}): Promise<void> {
  await fetch(`${API_BASE}/types`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export async function updateType(
  id: number,
  payload: { libelle: string; description: string },
): Promise<void> {
  await fetch(`${API_BASE}/types/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export async function deleteType(id: number): Promise<Response> {
  return fetch(`${API_BASE}/types/${id}`, { method: "DELETE" });
}

export async function createFormat(payload: { libelle: string }): Promise<void> {
  await fetch(`${API_BASE}/formats`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export async function updateFormat(id: number, payload: { libelle: string }): Promise<void> {
  await fetch(`${API_BASE}/formats/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export async function deleteFormat(id: number): Promise<void> {
  await fetch(`${API_BASE}/formats/${id}`, { method: "DELETE" });
}

