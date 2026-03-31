import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConceitosPage } from './conceitos.page';

describe('ConceitosPage', () => {
  let component: ConceitosPage;
  let fixture: ComponentFixture<ConceitosPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ConceitosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
