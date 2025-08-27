import { AfterViewInit, Component, viewChild, OnInit } from '@angular/core';
import { Product } from '../models/product';
import { ProductDetail } from '../product-detail/product-detail';
import { SortPipe } from '../sort-pipe';
import { ProductsService } from '../products-service';
import { CommonModule } from '@angular/common';
import { FavoritesComponent } from '../favorites/favorites-component';
import { ProductViewComponent } from "../product-view/product-view";

@Component({
  selector: 'app-product-list',
  imports: [ProductDetail, SortPipe, CommonModule, FavoritesComponent, ProductViewComponent],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
  providers: [ProductsService]
})
export class ProductList implements AfterViewInit {
  productDetail = viewChild(ProductDetail)
 
  constructor(private productService: ProductsService) {}
    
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
