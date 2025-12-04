import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardYear } from './card-year';

describe('CardYear', () => {
  let component: CardYear;
  let fixture: ComponentFixture<CardYear>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardYear]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardYear);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
