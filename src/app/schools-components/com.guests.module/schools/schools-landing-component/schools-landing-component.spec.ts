import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SchoolsLandingComponent } from './schools-landing-component';

describe('SchoolsLandingComponent', () => {
  let component: SchoolsLandingComponent;
  let fixture: ComponentFixture<SchoolsLandingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SchoolsLandingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SchoolsLandingComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
