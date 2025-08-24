import { Component, OnInit } from '@angular/core';
import { Products } from '../products';
import { Product } from '../models/product';
import { CommonModule, SlicePipe } from '@angular/common';

@Component({
  selector: 'app-favorites',
  imports: [SlicePipe, CommonModule],
  templateUrl: './favorites.html',
  styleUrl: './favorites.css'
})
export class Favorites implements OnInit {
  products: Product[] = [];

  constructor(private productService: Products) {}

  ngOnInit(): void {
    this.products = this.productService.getProducts();
  }

}
