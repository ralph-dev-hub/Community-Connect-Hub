import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppUserStatistics } from './app-user-statistics';

describe('AppUserStatistics', () => {
  let component: AppUserStatistics;
  let fixture: ComponentFixture<AppUserStatistics>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppUserStatistics]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppUserStatistics);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
