import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  template: `
    <main>
      <h1>Reminders</h1>
      <form (ngSubmit)="save()">
        <label for="reminder">Reminder</label>
        <input id="reminder" name="reminder" [(ngModel)]="text" placeholder="What do you need to remember?" required [disabled]="saving" />
        <button type="submit" [disabled]="saving || !text.trim()">{{ saving ? 'Saving...' : 'Save reminder' }}</button>
      </form>
      @if (message) {
        <p role="status">{{ message }}</p>
      }
    </main>
  `
})
export class AppComponent {
  private http = inject(HttpClient);
  text = '';
  saving = false;
  message = '';

  save() {
    if (this.saving || !this.text.trim()) return;
    this.saving = true;
    this.message = '';
    this.http.post('http://localhost:5107/api/reminders', { text: this.text }).subscribe({
      next: () => {
        this.text = '';
        this.saving = false;
        this.message = 'Reminder saved.';
      },
      error: () => {
        this.saving = false;
        this.message = 'Could not save your reminder. Please try again.';
      }
    });
  }
}
