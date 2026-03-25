import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FooterHrml } from './footer';

describe('FooterHrml', () => {
  let component: FooterHrml;
  let fixture: ComponentFixture<FooterHrml>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FooterHrml],
    }).compileComponents();

    fixture = TestBed.createComponent(FooterHrml);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
