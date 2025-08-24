import { Pipe, PipeTransform } from '@angular/core';
import { Product } from './models/product'

@Pipe({
  name: 'sort'
})
export class SortPipe implements PipeTransform {

  transform(value: Product[], ...args: unknown[]): unknown {
    if (value && typeof value[Symbol.iterator] === 'function') {
      return value?.sort((a: Product, b: Product) => a.title < b.title ? -1 : a.title > b.title ? 1 : 0)
    }
    return [];
  }

}
