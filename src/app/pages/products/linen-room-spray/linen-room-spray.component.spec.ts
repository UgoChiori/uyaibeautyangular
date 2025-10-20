import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LinenRoomSprayComponent } from './linen-room-spray.component';

describe('LinenRoomSprayComponent', () => {
  let component: LinenRoomSprayComponent;
  let fixture: ComponentFixture<LinenRoomSprayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LinenRoomSprayComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LinenRoomSprayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
