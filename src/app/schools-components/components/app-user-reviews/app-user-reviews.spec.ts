import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppUserReviews } from './app-user-reviews';

describe('AppUserReviews', () => {
  let component: AppUserReviews;
  let fixture: ComponentFixture<AppUserReviews>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppUserReviews]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppUserReviews);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
