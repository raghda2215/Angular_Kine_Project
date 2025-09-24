import { Component, OnInit } from '@angular/core';
import { team } from 'src/models/team';
import { TeamService } from 'src/service/team.service';

@Component({
  selector: 'app-team',
  templateUrl: './team.component.html',
  styleUrls: ['./team.component.css']
})
export class TeamComponent  implements OnInit {
  
    dataSource:team[]=[]
  constructor(private MS:TeamService) { }
  ngOnInit(){
    this.MS.GetAllTeams().subscribe((a)=>{
      this.dataSource=a;
    })
  }
  displayedColumns: string[] = ['nom', 'specialite','photo','socials','employee'];
  
}
