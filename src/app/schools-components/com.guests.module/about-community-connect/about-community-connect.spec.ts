import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutCommunityConnect } from './about-community-connect';

describe('AboutCommunityConnect', () => {
  let component: AboutCommunityConnect;
  let fixture: ComponentFixture<AboutCommunityConnect>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutCommunityConnect]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AboutCommunityConnect);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
