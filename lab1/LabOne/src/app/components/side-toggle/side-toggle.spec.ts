import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SideToggle } from './side-toggle';

describe('SideToggle', () => {
  let component: SideToggle;
  let fixture: ComponentFixture<SideToggle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SideToggle],
    }).compileComponents();

    fixture = TestBed.createComponent(SideToggle);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
