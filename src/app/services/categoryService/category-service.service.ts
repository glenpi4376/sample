import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CategoryServiceService {
  private categories: any[] = []; // Change the type as needed

  constructor() {}

  setCategory(categoryList: string[]): void {
    this.categories = categoryList;
  }

  getCategory(): string[] {
    return this.categories;
  }
}
