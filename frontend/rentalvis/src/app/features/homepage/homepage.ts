
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Property {
  id: number;
  name: string;
  location: string;
  price: number;
  image: string;
  type: string;
  bedrooms: number;
  bathrooms: number;
  category: string;
}

@Component({
  selector: 'app-homepage',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './homepage.html'
})
export class Homepage {

  searchTerm = '';
  selectedLocation = '';
  selectedType = '';
  maxPrice: number | null = null;
  selectedBedrooms = '';

  locations = [
    'Lekki',
    'Victoria Island',
    'Ikoyi',
    'Ajah',
    'Ikeja'
  ];

  propertyTypes = [
    'Apartment',
    'Detached Duplex',
    'Semi-Detached Duplex',
    'Terrace House'
  ];

  properties: Property[] = [
    {
      id: 1,
      name: 'Luxury Beachfront Villa',
      location: 'Lekki Phase 1, Lagos',
      price: 8500000,
      image: 'images/gregorybutler-large-home-389271_1920.jpg',
      type: 'Detached Duplex',
      bedrooms: 5,
      bathrooms: 4,
      category: 'For Rent'
    },
    {
      id: 2,
      name: 'Modern Luxury Kitchen Apartment',
      location: 'Victoria Island, Lagos',
      price: 4500000,
      image: 'images/shadowfirearts-kitchen-1940174_1920.jpg',
      type: 'Apartment',
      bedrooms: 3,
      bathrooms: 3,
      category: 'For Rent'
    },
    {
      id: 3,
      name: 'Contemporary Family Home',
      location: 'Ajah, Lagos',
      price: 3500000,
      image: 'images/pexels-house-1867187_1920.jpg',
      type: 'Semi-Detached Duplex',
      bedrooms: 4,
      bathrooms: 3,
      category: 'For Rent'
    },
    {
      id: 4,
      name: 'Modern Minimalist Residence',
      location: 'Ikoyi, Lagos',
      price: 12000000,
      image: 'images/giovanni_cg-house-1477041_1920.jpg',
      type: 'Detached Duplex',
      bedrooms: 4,
      bathrooms: 4,
      category: 'For Rent'
    }
  ];

  get filteredProperties(): Property[] {
    return this.properties.filter(property => {

      const search = this.searchTerm.trim().toLowerCase();

      const matchesSearch =
        !search ||
        property.name.toLowerCase().includes(search) ||
        property.location.toLowerCase().includes(search);

      const matchesLocation =
        !this.selectedLocation ||
        property.location.toLowerCase().includes(
          this.selectedLocation.toLowerCase()
        );

      const matchesType =
        !this.selectedType ||
        property.type === this.selectedType;

      const matchesPrice =
        this.maxPrice === null ||
        property.price <= this.maxPrice;

      const matchesBedrooms =
        !this.selectedBedrooms ||
        property.bedrooms >= Number(this.selectedBedrooms);

      return matchesSearch &&
        matchesLocation &&
        matchesType &&
        matchesPrice &&
        matchesBedrooms;
    });
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.selectedLocation = '';
    this.selectedType = '';
    this.maxPrice = null;
    this.selectedBedrooms = '';
  }

}
