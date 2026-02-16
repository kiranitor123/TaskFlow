import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskCardComponent } from './task-card';
import { By } from '@angular/platform-browser';

describe('TaskCardComponent', () => {
  let component: TaskCardComponent;
  let fixture: ComponentFixture<TaskCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskCardComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(TaskCardComponent);
    component = fixture.componentInstance;
    component.task = { id: 1, title: 'Test Task', completed: false, userId: 1 };
    fixture.detectChanges();
  });

  it('should render task title', () => {
    const titleElement = fixture.debugElement.query(By.css('h3')).nativeElement;
    expect(titleElement.textContent).toContain('Test Task');
  });

  it('should emit onToggle when button is clicked', () => {
    spyOn(component.onToggle, 'emit');
    const button = fixture.debugElement.query(By.css('button')).nativeElement;
    button.click();
    expect(component.onToggle.emit).toHaveBeenCalledWith(1);
  });
});