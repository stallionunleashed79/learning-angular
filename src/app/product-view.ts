import { Injectable } from '@angular/core';
import { ProductsService } from './products-service';
import { Product } from './models/product';

@Injectable()
export class ProductView {
  private product: Product | undefined
  
  constructor(private productService: ProductsService) {}

  getProduct(id: number): Product | undefined {
    const products = this.productService.getProducts();
    if (!this.product) {
      this.product = products?.find(product => product?.id === id);
    }
    return this.product;
  }
}
