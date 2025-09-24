import { Component, OnInit } from '@angular/core';
import { feature } from 'src/models/feature';
import { FeatureService } from 'src/service/feature.service';

@Component({
  selector: 'app-features',
  templateUrl: './features.component.html',
  styleUrls: ['./features.component.css']
})
export class FeaturesComponent implements OnInit {
  features: feature[] = [];

  constructor(private featureService: FeatureService) { }

  ngOnInit(): void {
    this.getAllFeatures();
  }

  getAllFeatures(): void {
    this.featureService.GetAllfeature().subscribe(data => {
      this.features = data;
    });
  }
}