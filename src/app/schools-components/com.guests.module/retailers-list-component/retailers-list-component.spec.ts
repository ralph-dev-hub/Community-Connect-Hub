import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RetailersListComponent } from './retailers-list-component';

describe('RetailersListComponent', () => {
  let component: RetailersListComponent;
  let fixture: ComponentFixture<RetailersListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RetailersListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RetailersListComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
