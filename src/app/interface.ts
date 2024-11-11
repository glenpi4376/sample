export interface Detail {
    cardTitle: string,
          name: string,
          ranking: number,
          starRating: number,
          stakeHolderType: string,
          imagesForCards:any [  ],
          location:Location,
          projectsExecutedViaApp:number;
  }
  export interface Location {
    area:string;
  }