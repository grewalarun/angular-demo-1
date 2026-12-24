import { Component, signal, computed } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Arun Kumar - Angular SSR');
  protected readonly count = signal(0);

  companyName: string = 'Tech Solutions';

  employees = signal([
    {
      id: 1,
      name: 'Rahul Sharma',
      role: 'Frontend Developer',
    },
    {
      id: 2,
      name: 'Priya Singh',
      role: 'Backend Developer',
    },
    {
      id: 3,
      name: 'Amit Verma',
      role: 'UI/UX Designer',
    },
  ]);

query = signal('');

  addEmployee() {
    const newEmployee = {
      id: Date.now(),
      name: 'New Employee',
      role: 'Software Developer',
    };
this.employees.update((list) => [
      ...list,newEmployee
    ]);
   // this.filteredEmployees = [...this.filteredEmployees, newEmployee];
  }

  removeEmployee(id: number) {
    //this.filteredEmployees = this.filteredEmployees.filter((employee) => employee.id !== id);
    this.employees.update((list) => list.filter((employee) => employee.id !== id));
  }

  //filteredEmployees = [...this.employees];

    filteredEmployees = computed(() => {
    const q = this.query();
    return this.employees().filter(
      (e) => e.name.toLowerCase().includes(q) || e.role.toLowerCase().includes(q),
    );
  });
  private debounceTimer?: ReturnType<typeof setTimeout>;

  searchTerm(event: Event) {
    clearTimeout(this.debounceTimer);

    const inputElement = event.target as HTMLInputElement;
    const search = inputElement.value.toLowerCase().trim();

    this.debounceTimer = setTimeout(() => {
      this.query.set(search);
    }, 3000);
  }
}
