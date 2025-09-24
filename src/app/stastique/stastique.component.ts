import { Component, OnInit } from '@angular/core';
import Chart from 'chart.js/auto';
import { StatisticsService } from '../services/statistics.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from 'src/service/auth.service';
import { Router } from '@angular/router';

interface RendezVous {
  id: number;
  department: string;
  date: string;
}

interface Service {
  id: number;
  titre: string;
}

interface Review {
  id: number;
  note: number;
}

interface Team {
  id: number;
}

interface DepartmentCounts {
  [key: string]: number;
}

interface ReviewCounts {
  [key: string]: number;
}

interface MonthlyData {
  [key: number]: number;
}

@Component({
  selector: 'app-stastique',
  templateUrl: './stastique.component.html',
  styleUrls: ['./stastique.component.css']
})
export class StastiqueComponent implements OnInit {
    profileForm: FormGroup;
    currentUser: any = null; 
  statsData: {
    teams: Team[];
    services: Service[];
    reviews: Review[];
    rendezvous: RendezVous[];
  } = {
    teams: [],
    services: [],
    reviews: [],
    rendezvous: []
  };

  constructor(private statsService: StatisticsService,private fb: FormBuilder, private authService: AuthService, private router: Router) {
      this.profileForm = this.fb.group({
          displayName: ['', Validators.required],
          email: ['', [Validators.required, Validators.email]],
          photoURL: [''],
          password: [''] 
        });
  }

  ngOnInit() {
    this.loadStats();
    this.authService.getCurrentUser().subscribe(user => {
      if (user) {
        this.currentUser = user;
        this.profileForm.patchValue({
          displayName: user.displayName ?? '',
          email: user.email ?? '',
          photoURL: user.photoURL ?? ''
        });
      }
    });
  }

  loadStats() {
    this.statsService.getAllStats().subscribe(data => {
      this.statsData = data;
      this.initializeAllCharts();
    });
  }

  initializeAllCharts() {
    this.initializeAppointmentsChart();
    this.initializeReviewsChart();
    this.initializeServicesChart();
    this.initializeMonthlyStatsChart();
    this.updateStatCards();
  }

  updateStatCards() {
    const patientsElement = document.querySelector('.patients .value');
    const appointmentsElement = document.querySelector('.appointments .value');
    const servicesElement = document.querySelector('.services .value');
    const teamElement = document.querySelector('.team .value');

    if (patientsElement) patientsElement.textContent = this.statsData.rendezvous.length.toString();
    if (appointmentsElement) appointmentsElement.textContent = this.statsData.rendezvous.length.toString();
    if (servicesElement) servicesElement.textContent = this.statsData.services.length.toString();
    if (teamElement) teamElement.textContent = this.statsData.teams.length.toString();
  }

  initializeAppointmentsChart() {
    const departmentCounts: DepartmentCounts = {};
    this.statsData.rendezvous.forEach((rdv: RendezVous) => {
      departmentCounts[rdv.department] = (departmentCounts[rdv.department] || 0) + 1;
    });

    const ctx = document.getElementById('appointmentsChart') as HTMLCanvasElement;
    if (!ctx) return;

    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: Object.keys(departmentCounts),
        datasets: [{
          label: 'Nombre de rendez-vous',
          data: Object.values(departmentCounts),
          backgroundColor: '#4facfe',
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'top',
          }
        }
      }
    });
  }

  initializeReviewsChart() {
    const reviewCounts: ReviewCounts = {
      '5 étoiles': 0,
      '4 étoiles': 0,
      '3 étoiles': 0,
      '2 étoiles': 0,
      '1 étoile': 0
    };

    this.statsData.reviews.forEach((review: Review) => {
      const key = `${review.note} étoile${review.note > 1 ? 's' : ''}` as keyof ReviewCounts;
      if (key in reviewCounts) {
        reviewCounts[key]++;
      }
    });

    const ctx = document.getElementById('reviewsChart') as HTMLCanvasElement;
    if (!ctx) return;

    new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: Object.keys(reviewCounts),
        datasets: [{
          data: Object.values(reviewCounts),
          backgroundColor: ['#43e97b', '#4facfe', '#f6d365', '#fda085', '#ff9a9e'],
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'bottom',
          }
        }
      }
    });
  }

  initializeServicesChart() {
    const ctx = document.getElementById('servicesChart') as HTMLCanvasElement;
    if (!ctx) return;

    new Chart(ctx, {
      type: 'line',
      data: {
        labels: this.statsData.services.map((service: Service) => service.titre),
        datasets: [{
          label: 'Services disponibles',
          data: this.statsData.services.map((service: Service) => 
            this.statsData.rendezvous.filter((rdv: RendezVous) => 
              rdv.department === service.titre
            ).length
          ),
          borderColor: '#4facfe',
          tension: 0.4
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'top',
          }
        }
      }
    });
  }

  initializeMonthlyStatsChart() {
    const monthlyData: MonthlyData = {};
    this.statsData.rendezvous.forEach((rdv: RendezVous) => {
      const month = new Date(rdv.date).getMonth();
      monthlyData[month] = (monthlyData[month] || 0) + 1;
    });

    const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];

    const ctx = document.getElementById('monthlyStatsChart') as HTMLCanvasElement;
    if (!ctx) return;

    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: months,
        datasets: [{
          label: 'Rendez-vous par mois',
          data: months.map((_, idx) => monthlyData[idx] || 0),
          backgroundColor: '#43e97b',
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'top',
          }
        }
      }
    });
  }
  
  logout() {
    this.authService.signOut()
      .then(() => {
        console.log('Déconnexion réussie');
        this.router.navigate(['/login']);
      })
      .catch(error => {
        console.error('Erreur lors de la déconnexion', error);
      });
  }
}



