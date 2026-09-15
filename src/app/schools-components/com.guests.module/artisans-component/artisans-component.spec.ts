import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceProvidersComponent } from './artisans-component';

describe('ServiceProvidersComponent', () => {
  let component: ServiceProvidersComponent;
  let fixture: ComponentFixture<ServiceProvidersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiceProvidersComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServiceProvidersComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
