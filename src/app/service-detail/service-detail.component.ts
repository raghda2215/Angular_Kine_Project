import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { service } from 'src/models/service';


import { OffreService } from 'src/service/offre.service';

@Component({
  selector: 'app-service-detail',
  templateUrl: './service-detail.component.html',
  styleUrls: ['./service-detail.component.css']
})
export class ServiceDetailComponent implements OnInit {

  service: service | undefined;  // Correction du type

  constructor(private route: ActivatedRoute, private offreService: OffreService) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.offreService.getSserviceById(id).subscribe((data) => {
        this.service = data;
        console.log(this.service); // Ajoutez ceci pour déboguer
      });
    }
  }
}

