import { Component, ChangeDetectionStrategy } from '@angular/core';
//Material libraries
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterModule } from "@angular/router";
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-artisans-component',
    imports: [
    MatButtonModule,
    MatSidenavModule,
    MatToolbarModule,
    MatCardModule,
    MatSelectModule,
    MatFormFieldModule,
    RouterModule,
    MatIconModule,
    MatDividerModule,
    CommonModule
  ],
  templateUrl: './artisans-component.html',
  styleUrl: './artisans-component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ServiceProvidersComponent {

}
