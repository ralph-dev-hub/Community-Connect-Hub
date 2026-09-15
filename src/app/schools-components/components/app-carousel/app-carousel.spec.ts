import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppCarousel } from './app-carousel';

describe('AppCarousel', () => {
  let component: AppCarousel;
  let fixture: ComponentFixture<AppCarousel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppCarousel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppCarousel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
