import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppPrivateInstructors } from './app-private-instructors';

describe('AppPrivateInstructors', () => {
  let component: AppPrivateInstructors;
  let fixture: ComponentFixture<AppPrivateInstructors>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppPrivateInstructors]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppPrivateInstructors);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
