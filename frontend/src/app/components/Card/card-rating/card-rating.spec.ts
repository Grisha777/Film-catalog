import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardRating } from './card-rating';

describe('CardRating', () => {
  let component: CardRating;
  let fixture: ComponentFixture<CardRating>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardRating]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardRating);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
