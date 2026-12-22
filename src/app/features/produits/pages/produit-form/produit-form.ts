import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProduitService } from '../../services/produit';
import { ProduitPayload } from '../../models/produit.model';


@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-produit-form',
  styleUrl: './produit-form.css',
  templateUrl: './produit-form.html',
})
export class ProduitForm {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private service = inject(ProduitService);
 
  id: string | null = null;
  erreur = '';
 
  form = this.fb.nonNullable.group({
    nom: ['', [Validators.required, Validators.maxLength(100)]],
    reference: ['', [Validators.required, Validators.maxLength(30)]],
    description: [''],
    prixAchat: [0, [Validators.required, Validators.min(0)]],
    prixVente: [0, [Validators.required, Validators.min(0)]],
    quantite: [0, [Validators.required, Validators.min(0)]],
    seuilAlerte: [0, [Validators.required, Validators.min(0)]],
    categorie: ['Informatique', Validators.required],
    statut: ['ACTIF' as 'ACTIF' | 'INACTIF']
  });
 
  get modification(): boolean { return this.id !== null; }
 
  ngOnInit(): void {
    const idRoute = this.route.snapshot.paramMap.get('id');
    if (!idRoute) return;
    this.id = idRoute;
    
    const produit = this.service.obtenirParId(idRoute);
 
    if (!produit) {
      this.erreur = 'Produit introuvable.';
      return;
    }
    //this.form.patchValue(produit);
  }
 
  enregistrer(): void {
    this.erreur = '';
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
 
    const payload: ProduitPayload = this.form.getRawValue();
 
    if (this.id === null) {
      this.service.ajouter(payload);
    } else {
      const ok = this.service.modifier(this.id, payload);
      if (!ok) {
        this.erreur = 'Le produit n’existe plus.';
        return;
      }
    }
 
    this.router.navigate(['/produits']);
  }

}
