import { Component, OnInit } from '@angular/core';
import { ProductsService } from '../products-service';
import { Product } from '../models/product';
import { CommonModule, SlicePipe } from '@angular/common';
import { FavoritesService } from '../favorites-service';
import favoritesFactory from '../favorites';

@Component({
  selector: 'app-favorites',
  imports: [SlicePipe, CommonModule],
  templateUrl: './favorites-component.html',
  styleUrl: './favorites-component.css',
  providers: [
    { provide: ProductsService, useFactory: favoritesFactory(false) }
  ]
})
export class FavoritesComponent implements OnInit {
  products: Product[] = [];

  constructor(private productService: ProductsService) {}

  ngOnInit(): void {
    this.products = this.productService.getProducts();
    console.log(`PRODUCTS IN FAVORITES ${JSON.stringify(this.products)}`)
  }

}
