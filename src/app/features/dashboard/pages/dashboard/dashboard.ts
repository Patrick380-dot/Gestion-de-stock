import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ProduitService } from '../../../produits/services/produit';
import { Produit } from '../../../produits/models/produit.model';


@Component({
  imports: [],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnInit {

  private produitService = inject(ProduitService);
  produits = signal<Produit[]>([]);

  ngOnInit(): void {
    this.obtenirListesProduits();
  }
 
  totalProduits = computed(() => this.produits().length);
  stockFaible = computed(() =>
    this.produits().filter(p => p.quantite <= p.seuilAlerte).length
  );
  valeurStock = computed(() =>
    this.produits().reduce((total, p) => total + p.prixAchat * p.quantite, 0)
  );
 
  formaterMontant(montant: number): string {
    return new Intl.NumberFormat('fr-FR').format(montant) + ' FCFA';
  }

  obtenirListesProduits(): void {
    this.produitService.obtenirListesProduits().subscribe(
      (produits) => {
        this.produits.set(produits);
        console.log('Liste des produits dans liste produits :', this.produits());
      }
    );
   } 
}

