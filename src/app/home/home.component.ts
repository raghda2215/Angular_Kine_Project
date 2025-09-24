import { AfterViewInit, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { feature } from 'src/models/feature';
import { Rendezvous } from 'src/models/rendezvous';
import { review } from 'src/models/review';
import { service } from 'src/models/service';
import { team } from 'src/models/team';
import { FeatureService } from 'src/service/feature.service';
import { OffreService } from 'src/service/offre.service';
import { RendezvousService } from 'src/service/rendezvous.service';
import { ReviewService } from 'src/service/review.service';
import { TeamService } from 'src/service/team.service';
declare var $: any;

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})



export class HomeComponent implements OnInit, AfterViewInit {
   rendezvous: Rendezvous = {
      firstName: '',
      email: '',
      phone: '',
      gender: '',
      date: '',
      department: '',
      comments: ''
    };
  
  
   services: service[] = [];
   
   features: feature[] = [];
   dataSource:team[]=[]
     reviews: review[] = [];
  
    constructor(private offreService: OffreService,private featureService: FeatureService,private MS:TeamService, private reviewService: ReviewService,
        private cdr: ChangeDetectorRef,private rendezvousService: RendezvousService) { }
  
    ngOnInit(): void {
      this.getAllServices();
      this.getAllFeatures();
      this.MS.GetAllTeams().subscribe((a)=>{
        this.dataSource=a;
      })
      this.getReviews();
    }
  
    getAllServices(): void {
      this.offreService.GetAllService().subscribe(data => {
        this.services = data;
      });
    }

    


    
      getAllFeatures(): void {
        this.featureService.GetAllfeature().subscribe(data => {
          this.features = data;
        });
      }
     
     
        displayedColumns: string[] = ['nom', 'specialite','photo','socials','employee'];
        getReviews(): void {
          this.reviewService.GetAllReviews().subscribe(
            (data) => {
              console.log('Données des avis:', data);
              if (data && data.length) {
                this.reviews = data;
                this.initializeCarousel(); // Initialiser le carousel ici
              } else {
                console.error('Aucun avis trouvé');
              }
              this.cdr.detectChanges();
            },
            (error) => {
              console.error('Erreur lors de la récupération des avis:', error);
            }
          );
        }
        
      
        initializeCarousel() {
          setTimeout(() => {
            $('.owl-carousel').owlCarousel({
              items: 1,
              loop: true,
              center: true,
              margin: 0,
              nav: true,
              dots: true,
              autoplay: true,
              autoplayTimeout: 5000,
              autoplayHoverPause: true,
              navText: [
                '<i class="fas fa-arrow-left"></i>',
                '<i class="fas fa-arrow-right"></i>',
              ],
              responsive: {
                0: {
                  items: 1,
                },
              },
            });
          }, 0);
        }
      
        ngAfterViewInit() {
          // Initialisation de la carousel Owl en jQuery après que le DOM soit prêt
        }
        onSubmit() {
          this.rendezvousService.addRendezvous(this.rendezvous).subscribe({
            next: (res) => {
              alert('Rendez-vous ajouté avec succès !');
            },
            error: (err) => {
              console.error(err);
              alert('Erreur lors de l\'ajout du rendez-vous');
            }
          });
        }
}
