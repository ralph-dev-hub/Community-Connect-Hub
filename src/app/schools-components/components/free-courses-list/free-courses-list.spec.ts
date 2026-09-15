import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FreeCoursesList } from './free-courses-list';

describe('FreeCoursesList', () => {
  let component: FreeCoursesList;
  let fixture: ComponentFixture<FreeCoursesList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FreeCoursesList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FreeCoursesList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
