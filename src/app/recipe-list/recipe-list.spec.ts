import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RepiceList } from './recipe-list';

describe('RepiceList', () => {
  let component: RepiceList;
  let fixture: ComponentFixture<RepiceList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RepiceList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RepiceList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
