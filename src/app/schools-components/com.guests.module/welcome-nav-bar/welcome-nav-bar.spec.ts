import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WelcomeNavBar } from './welcome-nav-bar';

describe('WelcomeNavBar', () => {
  let component: WelcomeNavBar;
  let fixture: ComponentFixture<WelcomeNavBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WelcomeNavBar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WelcomeNavBar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
