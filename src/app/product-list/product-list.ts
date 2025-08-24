import { AfterViewInit, Component, viewChild, OnInit } from '@angular/core';
import { Product } from '../models/product';
import { ProductDetail } from '../product-detail/product-detail';
import { SortPipe } from '../sort-pipe';
import { Products } from '../products';
import { CommonModule } from '@angular/common';
import { Favorites } from '../favorites/favorites';
import { ProductViewComponent } from "../product-view/product-view";

@Component({
  selector: 'app-product-list',
  imports: [ProductDetail, SortPipe, CommonModule, Favorites, ProductViewComponent],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
  providers: [Products]
})
export class ProductList implements AfterViewInit {
  productDetail = viewChild(ProductDetail)
 
  constructor(private productService: Products) {}
    
  ngOnInit(): void {
    this.products = this.productService.getProducts();
  }

 ngAfterViewInit(): void {
   const productInfo = this.productDetail()!.product()
   console.log(`PRODUCT DETAILS FROM PRODUCT LIST ${JSON.stringify(productInfo)}`)
 }
 products: Product[] = [];
 selectedProduct: Product | undefined
 onAdded(product: Product) {
  alert(`${this.selectedProduct!.title} added to the cart`)
 }
 onClear(){
  this.selectedProduct = undefined
 }
}
