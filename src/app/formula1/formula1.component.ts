import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

type RivalCar = { lane: number; y: number };
type Driver = { name: string; team: string; rating: number };

@Component({
  selector: 'app-formula1',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './formula1.component.html',
  styleUrls: ['./formula1.component.css'],
})
export class Formula1Component {
  drivers: Driver[] = [
    { name: 'Lewis Hamilton', team: 'Ferrari', rating: 94 },
    { name: 'Lando Norris', team: 'McLaren', rating: 95 },
    { name: 'Charles Leclerc', team: 'Ferrari', rating: 93 },
    { name: 'Max Verstappen', team: 'Red Bull', rating: 98 },
    { name: 'George Russell', team: 'Mercedes', rating: 92 },
    { name: 'Oscar Piastri', team: 'McLaren', rating: 91 },
  ];

  selectedDriver = '';
  raceDone = false;
  winner = '';
  podium: Driver[] = [];
  modalOpen = false;
  modalMessage = '';
  modalSuccess = false;

  private wrongMessages = [
    'That was a pit stop into the wrong garage.',
    'DRS denied. Try again.',
    'You’ve gone wide at Copse. Wrong answer.',
    'That pick spun out on the opening lap.',
    'Safety car deployed — that wasn’t it.',
    'You’ve pitted for the wrong team.',
    'Track limits exceeded. Try again.',
    'That answer needs a better tire strategy.',
    'Box, box… and pick someone else.',
    'That prediction got understeer at Turn 1.',
  ];

  selectDriver(name: string): void {
    this.selectedDriver = name;
    this.raceDone = false;

    if (name === 'Max Verstappen') {
      this.showModal('Lights out and away we go! See you on Sunday!', true);
      this.winner = name;
      return;
    }

    this.showModal(this.randomWrongMessage(), false);
    this.winner = '';
  }

  runRace(): void {
    const results = [...this.drivers]
      .map((driver) => ({
        ...driver,
        score: driver.rating + Math.random() * 20,
      }))
      .sort((a, b) => b.score - a.score);

    this.podium = results
      .slice(0, 3)
      .map(({ name, team, rating }) => ({ name, team, rating }));
    this.winner = this.podium[0].name;
    this.raceDone = true;

    this.showModal(
      this.selectedDriver
        ? this.winner === this.selectedDriver
          ? `Great call — ${this.selectedDriver} won the British GP!`
          : `${this.selectedDriver} didn’t win. ${this.winner} took the flag.`
        : `${this.winner} won the British GP simulation.`,
      this.winner === this.selectedDriver
    );
  }

  resetGame(): void {
    this.selectedDriver = '';
    this.raceDone = false;
    this.winner = '';
    this.podium = [];
    this.modalOpen = false;
    this.modalMessage = '';
    this.modalSuccess = false;
  }

  closeModal(): void {
    this.modalOpen = false;
  }

  private showModal(message: string, success: boolean): void {
    this.modalMessage = message;
    this.modalSuccess = success;
    this.modalOpen = true;
  }

  private randomWrongMessage(): string {
    const index = Math.floor(Math.random() * this.wrongMessages.length);
    return this.wrongMessages[index];
  }
}
