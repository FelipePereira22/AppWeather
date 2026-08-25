import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WheatherSearchComponent } from './wheather-search.component';

describe('WheatherSearchComponent', () => {
  let component: WheatherSearchComponent;
  let fixture: ComponentFixture<WheatherSearchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WheatherSearchComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WheatherSearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
