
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
  status: 'Occupied' | 'Vacant' | 'Pending';
  bedrooms: number;
  bathrooms: number;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.html',
})
export class Dashboard {

  searchTerm = '';

  // Temporary user data
  user = {
    fullName: 'Bolakunmi',
    email: 'user@example.com',
    role: 'Property Manager'
  };

  stats = [
    {
      title: 'Total Properties',
      value: 24,
      description: 'Properties listed',
      icon: '⌂'
    },
    {
      title: 'Occupied',
      value: 18,
      description: 'Currently occupied',
      icon: '✓'
    },
    {
      title: 'Vacant',
      value: 4,
      description: 'Available properties',
      icon: '⌂'
    },
    {
      title: 'Total Tenants',
      value: 32,
      description: 'Active tenants',
      icon: '♙'
    }
  ];

  properties: Property[] = [
    {
      id: 1,
      name: 'Luxury Beachfront Villa',
      location: 'Lekki Phase 1, Lagos',
      price: 8500000,
      image: 'images/gregorybutler-large-home-389271_1920.jpg',
      type: 'Detached Duplex',
      status: 'Occupied',
      bedrooms: 5,
      bathrooms: 4
    },
    {
      id: 2,
      name: 'Modern Kitchen Apartment',
      location: 'Victoria Island, Lagos',
      price: 4500000,
      image: 'images/shadowfirearts-kitchen-1940174_1920.jpg',
      type: 'Luxury Apartment',
      status: 'Vacant',
      bedrooms: 3,
      bathrooms: 3
    },
    {
      id: 3,
      name: 'Contemporary Family Home',
      location: 'Ajah, Lagos',
      price: 3500000,
      image: 'images/pexels-house-1867187_1920.jpg',
      type: 'Semi-Detached Duplex',
      status: 'Occupied',
      bedrooms: 4,
      bathrooms: 3
    },
    {
      id: 4,
      name: 'Modern Minimalist Residence',
      location: 'Ikoyi, Lagos',
      price: 12000000,
      image: 'images/giovanni_cg-house-1477041_1920.jpg',
      type: 'Detached Duplex',
      status: 'Pending',
      bedrooms: 4,
      bathrooms: 4
    }
  ];

  activities = [
    {
      title: 'New property application',
      description: 'A new application was submitted for a property in Lekki.',
      time: '10 minutes ago',
      icon: '↗'
    },
    {
      title: 'Property updated',
      description: 'A property listing was recently updated.',
      time: '2 hours ago',
      icon: '✓'
    },
    {
      title: 'New tenant registered',
      description: 'A new tenant account was created.',
      time: 'Yesterday',
      icon: '+'
    }
  ];

  get filteredProperties(): Property[] {
    const term = this.searchTerm.trim().toLowerCase();

    if (!term) {
      return this.properties;
    }

    return this.properties.filter(property =>
      property.name.toLowerCase().includes(term) ||
      property.location.toLowerCase().includes(term) ||
      property.type.toLowerCase().includes(term)
    );
  }

}
