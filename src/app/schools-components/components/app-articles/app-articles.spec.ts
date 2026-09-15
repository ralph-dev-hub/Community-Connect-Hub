import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppArticles } from './app-articles';

describe('AppArticles', () => {
  let component: AppArticles;
  let fixture: ComponentFixture<AppArticles>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppArticles]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppArticles);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
