import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SettingsAndProfileComponent } from '../../settings-and-profile.component';

describe('SettingsAndProfileComponent', () => {
  let component: SettingsAndProfileComponent;
  let fixture: ComponentFixture<SettingsAndProfileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SettingsAndProfileComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(SettingsAndProfileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
