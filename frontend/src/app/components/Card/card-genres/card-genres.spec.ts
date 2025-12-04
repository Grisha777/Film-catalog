import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardGenres } from './card-genres';

describe('CardGenres', () => {
  let component: CardGenres;
  let fixture: ComponentFixture<CardGenres>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardGenres]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardGenres);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
