import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppNewsletter } from './app-newsletter';

describe('AppNewsletter', () => {
  let component: AppNewsletter;
  let fixture: ComponentFixture<AppNewsletter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppNewsletter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppNewsletter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
