import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SchoolsConceptComponent } from './schools-concept-component';

describe('SchoolsConceptComponent', () => {
  let component: SchoolsConceptComponent;
  let fixture: ComponentFixture<SchoolsConceptComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SchoolsConceptComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SchoolsConceptComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
