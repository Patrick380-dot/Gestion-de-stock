import { inject, Injectable } from '@angular/core';
import { Produit, ProduitPayload } from '../models/produit.model'
import { environment } from '../../../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ProduitService {

    private apiUrl = environment.apiUrl;
    private httpClient = inject(HttpClient);
    public listeProduits: Produit[] = [];


    obtenirListesProduits()  {
       return this.httpClient.get<Produit[]>(`${this.apiUrl}/produits`);
    }

    obtenirParId(id: string) {
        return this.httpClient.get<Produit>(`${this.apiUrl}/produits/${id}`);
        //return this.listeProduits.find(p => p.id === id);
    }

    ajouter(payload: ProduitPayload) {
        return this.httpClient.post<Produit>(`${this.apiUrl}/produits`, payload);
    }

    modifier(id: string, payload: ProduitPayload) {
        return this.httpClient.put<Produit>(`${this.apiUrl}/produits/${id}`, payload);
    }

    supprimer(id: string) {
        return this.httpClient.delete<void>(`${this.apiUrl}/produits/${id}`);
    }
}
