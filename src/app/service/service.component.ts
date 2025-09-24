import { Component, OnInit } from '@angular/core';
import { service } from 'src/models/service';
import { OffreService } from 'src/service/offre.service';

@Component({
  selector: 'app-service',
  templateUrl: './service.component.html',
  styleUrls: ['./service.component.css']
})
export class ServiceComponent implements OnInit {
  services: service[] = [];

  constructor(private offreService: OffreService) { }

  ngOnInit(): void {
    this.getAllServices();
  }

  getAllServices(): void {
    this.offreService.GetAllService().subscribe(data => {
      this.services = data;
    });
  }
}


