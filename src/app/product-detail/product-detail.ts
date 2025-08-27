import { ChangeDetectionStrategy, Component, input, OnChanges, output, SimpleChanges } from '@angular/core';
import { Product } from '../models/product';
import { CommonModule } from '@angular/common';
import { Numeric } from "../numeric";
import { ProductsService } from '../products-service';

@Component({
  selector: 'app-product-detail',
  imports: [CommonModule, Numeric],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductDetail implements OnChanges {
  ngOnChanges(changes: SimpleChanges): void {
    const product = changes['product'];
    if (!product.isFirstChange()) {
    console.log(`Old and current values ${product.previousValue!.title}, ${product.currentValue!.title}`)
    }
  }
  product = input<Product>();
  added = output<Product>();
  clear = output();

  addToCart() {
    this.added.emit(this.product()!);
  }
  clearCart() {
    this.clear.emit();
  }

  get productTitle() {
    return this.product()!.title
  }
}
