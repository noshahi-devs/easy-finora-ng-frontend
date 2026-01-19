import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [NgFor],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {

  menu = [
    'Home',
    'Categories',
    'Men',
    'Women',
    'Orders',
    'Wishlist',
    'Settings'
  ];

}
