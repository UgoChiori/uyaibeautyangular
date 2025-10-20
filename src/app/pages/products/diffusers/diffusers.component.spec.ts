import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DiffusersComponent } from './diffusers.component';

describe('DiffusersComponent', () => {
  let component: DiffusersComponent;
  let fixture: ComponentFixture<DiffusersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DiffusersComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DiffusersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
