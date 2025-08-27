import { Component, Host, input, OnInit } from '@angular/core';
import { ProductView } from '../product-view';
import { Product } from '../models/product';

@Component({
  selector: 'app-product-view',
  imports: [],
  templateUrl: './product-view.html',
  styleUrl: './product-view.css',
  providers: [ProductView]
})
export class ProductViewComponent implements OnInit {
  
  constructor(@Host() private productViewService: ProductView) {}

  ngOnInit(): void {
    this.product = this.productViewService.getProduct(this.id()!)
  }
  id = input<number>();
  product: Product | undefined;

}
