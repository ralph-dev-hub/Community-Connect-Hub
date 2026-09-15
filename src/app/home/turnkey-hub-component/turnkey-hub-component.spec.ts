import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TurnkeyHubComponent } from './turnkey-hub-component';

describe('TurnkeyHubComponent', () => {
  let component: TurnkeyHubComponent;
  let fixture: ComponentFixture<TurnkeyHubComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TurnkeyHubComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TurnkeyHubComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
