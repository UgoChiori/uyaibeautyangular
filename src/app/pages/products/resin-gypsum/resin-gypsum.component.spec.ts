import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResinGypsumComponent } from './resin-gypsum.component';

describe('ResinGypsumComponent', () => {
  let component: ResinGypsumComponent;
  let fixture: ComponentFixture<ResinGypsumComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResinGypsumComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResinGypsumComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
