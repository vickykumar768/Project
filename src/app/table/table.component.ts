import { Component, OnInit } from '@angular/core';
import { CommonServiceService } from '../common-service.service';

@Component({
  selector: 'app-table',
  imports: [],
  templateUrl: './table.component.html',
  styleUrl: './table.component.css'
})
export class TableComponent implements OnInit {


  constructor(private commonServiceService : CommonServiceService) { 
  }

  ngOnInit(): void {
    this.commonServiceService.getJsonData().subscribe((data)=>{
      console.log(data);
    })
  }
}
