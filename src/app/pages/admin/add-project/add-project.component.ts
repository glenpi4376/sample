import { Component } from '@angular/core';
import { IwTextboxComponent } from '../../../components/iw-textbox/iw-textbox.component';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IwButtonComponent } from '../../../components/iw-button/iw-button.component';
import { IwMultiSelectComponent } from '../../../components/iw-multi-select/iw-multi-select.component';
import { IwTextareaComponent } from '../../../components/iw-textarea/iw-textarea.component';
import { IwFileUploadComponent } from '../../../components/iw-file-upload/iw-file-upload.component';
import { CommonServiceLayerService, RequestPayLoadFormat } from '../../../../services/common-service-layer.service';
import { Config } from '../config/config';
interface country{value:any,id:any}
@Component({
  selector: 'app-add-project',
  standalone: true,
  imports: [IwTextboxComponent,CommonModule,ReactiveFormsModule,IwButtonComponent,IwMultiSelectComponent,IwTextareaComponent,IwFileUploadComponent],
  templateUrl: './add-project.component.html',
  styleUrl: './add-project.component.scss'
})
export class AddProjectComponent {
isSubmitted=false;
selectedState:Array<any> = [];
selectedCity:Array<any> = [];
selectedCountry:Array<any> = [];
toasterClass="hide"
rolesType=[
// { value: 'Admin', id: 'Admin' },
{ value: 'Service Provider', id: 'Service Provider' },
];
AdminRoles=[
  { value: 'Super Admin', id: 'Super Admin' },
  { value: 'Content Admin', id: 'Content Admin' },
  { value: 'Finance Admin', id: 'Finance Admin' },
  { value: 'Account Manager', id: 'Account Manager' },
];
selectedFeatured:Array<any> = [];
featuredList=[{value:'Yes',id:'Yes'},{value:'No',id:'No'}]
serviceProviderRoles=[
  { value: 'Interior Designers', id: 'Interior Designers' },
  { value: 'Turnkey Contractors', id: 'Turnkey Contractors' },
  { value: 'Consultants', id: 'Consultants' },
  { value: 'Project Manager', id: 'Project Manager' },
  { value: 'Legal Consultant', id: 'Legal Consultant' },
  { value: 'Cost Consultant', id: 'Cost Consultant' },
]
countryList:Array<any> = [];;
stateList:Array<any> = [];;
cityList:Array<any> = [];;
roles:Array<any> = [];
selectedRoleType: Array<any> = [];
selectedRole: Array<any> = [];
files: File[] = [];  // Store the dropped files
isDragging: boolean = false;  // Track if the file is being dragged over the drop zone
projectForm: FormGroup
constructor(private fb: FormBuilder,private http: CommonServiceLayerService) {
      this.projectForm = this.fb.group({
        stakeholderType:['',Validators.required],
        companyName:['',Validators.required],
contactPerson:[''],
landPhone:[''],
mobileNumber:[''],
address:[''],
country:[''],
state:[''],
city:[''],
area:[''],
establishedYear:[''],
pinCode:[''],
email:[''],
websiteURL:[''],
companyLogo:[''],
regDoc:[''],
gstReg:[''],
factoryLicence :[''],
locationPin:[''],
tagLine:[''],
tagLineDesc:[''],
usp:[''],
description:[''],
showReelLink:[''],
bannerImage1:[''],
bannerImage2:[''],
whychooseus1:[''],
whychooseus2:[''],
whychooseus3:[''],
whychooseus4:[''],
whychooseus5:[''],
processAndApproach1:[''],
processAndApproach2:[''],
processAndApproach3:[''],
processAndApproach4:[''],
processAndApproach5:[''],
processAndApproach6:[''],
processAndApproach7:[''],
processAndApproach8:[''],
processAndApproachDesc1:[''],
processAndApproachDesc2:[''],
processAndApproachDesc3:[''],
processAndApproachDesc4:[''],
processAndApproachDesc5:[''],
processAndApproachDesc6:[''],
processAndApproachDesc7:[''],
processAndApproachDesc8:[''],
cardImage1:[''],
cardImage2:[''],
cardImage3:[''],
cardImage4:[''],
cardImage5:[''],

        projects:this.fb.array([]),

      })}
 ngOnInit(): void {
  this.addnewproj()
  this.getCountry();
 }
  projects():FormArray{
    return this.projectForm.get('projects') as FormArray;
  }
    get inputArray(): FormArray {
      return this.projectForm.get('inputArray') as FormArray;
    }
  
    addInputControl(): void {
      const control = this.fb.control('', Validators.required); // Add control with validators
      this.inputArray.push(control);
    }
  
    removeInputControl(projIndex:any,index: number): void {
      
    let imageArr= this.projectImages(projIndex) as FormArray;
    imageArr.removeAt(index);
    }
// Triggered when the user drags a file over the drop zone
onDragOver(event: DragEvent): void {
  event.preventDefault();  // Allow the drop
  this.isDragging = true;  // Change the drop zone style while dragging
}

// Triggered when the user leaves the drop zone
onDragLeave(event: DragEvent): void {
  this.isDragging = false;  // Remove the drag state styling
}

// Triggered when the user drops the files or folder
onDrop(event: DragEvent): void {
  event.preventDefault();  // Prevent default behavior (e.g., opening the file in the browser)
  this.isDragging = false;  // Remove the drag state styling

  // Get the files from the drop event
  const droppedFiles = event.dataTransfer?.files;
  if (droppedFiles) {
    // Reset the files array to avoid appending to previous files on multiple drops
    this.files = [];

    // Loop through the files and process them
    for (let i = 0; i < droppedFiles.length; i++) {
      const file = droppedFiles[i];
      // Add the file to the files array
      this.files.push(file);
    }
  }
}

selectDirectory(files:FileList| null) {
  if (!files) {
    console.error('No files selected');
    return;
  }
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    console.log('File Name:', file.name);
    console.log('File Type:', file.type);
    console.log('File Size:', file.size); // Size in bytes
    console.log('Last Modified:', file.lastModified); // Timestamp of last modification
  }
}
addProjectsArray(){
  let project=this.addProjects();
  this.projects().push(project)
}
addProjects(){
  const proj= this.fb.group({
    // projectTitle: ['',Validators.required],
    projectTitle: [''],
    projectValue:  [''],
    projectRating: [''],
    projectDescription:  [''],
    executedViaApp: [''],
    featured:  [''],
    imageArray: this.fb.array([
    
    ])
  })
  
  return proj;
}
projectImages(projIndex:number):FormArray{
const ctrl=this.projects().at(projIndex).get('imageArray') as FormArray
console.log(ctrl.controls)
  return this.projects().at(projIndex).get('imageArray') as FormArray;
}
private addProjImageGroup(image:any):FormGroup{
return this.fb.group({
  image:[image]
})
}
selectedFiles: File[] = []; // Array to store selected files

// Handle multiple file selection and append new files


getImages(projIndex: number): FormArray {
  return (this.projects().at(projIndex) as FormGroup).get('imageArray') as FormArray;
}
addprojImage(projIndex:any,image:any){
this.projectImages(projIndex).push(this.addProjImageGroup(image))
}
updateProjectImag(projIndex:any,imageIndex:any,image:any){
  this.projectImages(projIndex).at(imageIndex).patchValue({ image: image });

}
addImage(projIndex: number) {
  const project = this.projects().at(projIndex); // Get the specific project FormGroup
  const imageArray = project.get('imageArray') as FormArray; // Access imageArray FormArray

  // Add a new FormGroup to imageArray
  imageArray.push(
    this.fb.group({
      image: [''], // Ensure the 'image' control exists here
    })
  );
}
addnewproj(){
  this.addProjectsArray()

}
onFilesSelected(event: any,projIndex:any,imageIndex:any): void {
  
  const input = event.target as HTMLInputElement;
  if (input.files) {
    // Append new files to the existing array
    // this.selectedFiles = [...this.selectedFiles, ...Array.from(input.files)];
    this.selectedFiles.push(event.target.files[0])
    console.log('Updated selected files:', this.selectedFiles);
    this.selectedFiles.forEach((img)=>{
      console.log(event.target.files[0])
      console.log(img)
      this.updateProjectImag(projIndex,imageIndex,event.target.files[0])
      // this.addprojImage(projIndex,event.target.files[0])
    })
    console.log(this.projectForm)
  }
}
onFormSubmit(): void {
  
  this.isSubmitted=true;
  // if(!this.projectForm.invalid){
  console.log(this.projectForm.value);
  try{
  let payload= new FormData();
  let projectList:any=[];
  let project={}
  this.projects().controls.forEach((elt)=>{
    console.log(elt.value)
    project={projectTitle:elt.value.projectTitle,projectDescription:elt.value.projectDescription,featured:elt.value.featured}
    projectList.push(project)
  })
  let usp:any=[];  usp= [...usp, this.projectForm.controls['whychooseus1'].value, this.projectForm.controls['whychooseus2'].value,this.projectForm.controls['whychooseus3'].value,this.projectForm.controls['whychooseus4'].value];
let processAndApproaches:any=[];
// processAndApproaches=[...processAndApproaches,   {
//   title: this.projectForm.controls['processAndApproach1'].value,
//   description: "string"
// },
// {
//   title: this.projectForm.controls['processAndApproach2'].value,
//   description: "string"
// },
// {
//   title: this.projectForm.controls['processAndApproach3'].value,
//   description: "string"
// },
// {
//   title: this.projectForm.controls['processAndApproach4'].value,
//   description: "string"
// },
// {
//   title: this.projectForm.controls['processAndApproach5'].value,
//   description: "string"
// },
// {
//   title: this.projectForm.controls['processAndApproach6'].value,
//   description: "string"
// },
// {
//   title: this.projectForm.controls['processAndApproach7'].value,
//   description: "string"
// },
// {
//   title: this.projectForm.controls['processAndApproach8'].value,
//   description: "string"
// },
// ]

console.log(this.projectForm.controls['country'].value.id)
 let data1={
  stakeHolderTypeId: this.projectForm.controls['stakeholderType'].value ,
  gsT_reg_number: "string",
  estd_year: 0,
  websiteLink: this.projectForm.controls['websiteURL'].value,
  personOfContact: this.projectForm.controls['contactPerson'].value,
  anualTurnover: 0,
  // signUpDate: "2025-01-13T11:21:21.167Z",
  // endDate: "2025-01-13T11:21:21.167Z",
  // verified: true,
  // remarks: "string",
  // starRating: 0,
  protfolioInfo: {
      tagLine: this.projectForm.controls['tagLine'].value,
      description: this.projectForm.controls['tagLineDesc'].value,
      uniqueSellingPropositions: usp,
      processAndApproaches: [
          {
              title: this.projectForm.controls['processAndApproach1'].value,
              description: this.projectForm.controls['processAndApproachDesc1'].value
          },
          {
            title: this.projectForm.controls['processAndApproach2'].value,
            description: this.projectForm.controls['processAndApproachDesc2'].value
        },
        {
          title: this.projectForm.controls['processAndApproach3'].value,
          description: this.projectForm.controls['processAndApproachDesc3'].value
      },
      {
        title: this.projectForm.controls['processAndApproach4'].value,
        description: this.projectForm.controls['processAndApproachDesc4'].value
    },
    {
      title: this.projectForm.controls['processAndApproach5'].value,
      description: this.projectForm.controls['processAndApproachDesc5'].value
  },
  {
    title: this.projectForm.controls['processAndApproach6'].value,
    description: this.projectForm.controls['processAndApproachDesc6'].value
},
{
  title: this.projectForm.controls['processAndApproach7'].value,
  description: this.projectForm.controls['processAndApproachDesc7'].value
},
{
  title: this.projectForm.controls['processAndApproach8'].value,
  description: this.projectForm.controls['processAndApproachDesc8'].value
},
      ],
      servicesOffered: [
          "string"
      ]
  },
  // rankingParameters: {
  //     subscriptionPlan: 1,
  //     classification: 1,
  //     responses: [
  //         {
  //             "responsetimeInMinutes": 0
  //         }
  //     ],
  //     projectsExecutedViaApp: 0,
  //     valueOfProjectsExecutedViaApp: 0
  // },
  projects: [
      {
          images: [
          ],
          projectValue: 0,
          projectTitle: "string",
          projectRating: 0,
          projectDescription: "string",
          executedViaApp: true,
          featured: true
      },
{
          images: [
          ],
          projectValue: 0,
          projectTitle: "string",
          projectRating: 0,
          projectDescription: "string",
          executedViaApp: true,
          featured: true
      }
  ],
  // imagesForCards: [
      
  // ],
  // ranking: 0,
 
  // budgets: [
  //     {
  //         rate: 0,
  //         currency: "string"
  //     }
  // ],
  projectType: "string",


  cardTitle: this.projectForm.controls['tagLine'].value,
  areaDetails: [
      {
          locationId: this.projectForm.controls['city'].value.id,
          areaName: this.projectForm.controls['area'].value,
          zipCode: this.projectForm.controls['pinCode'].value
      }
  ],
  name: this.projectForm.controls['companyName'].value,
  email: this.projectForm.controls['email'].value,
  phone: this.projectForm.controls['mobileNumber'].value,
  
  locations: [
      {
          countryDetails: {
              id: (this.projectForm.controls['country'].value.id).id,
              countryCode: this.projectForm.controls['country'].value.id.countryCode,
              name: this.projectForm.controls['country'].value.id.name,
              currency: this.projectForm.controls['country'].value.id.currency,
              currencySymbol:this.projectForm.controls['country'].value.id.currencySymbol
          },
          regionDetails: {
              id: this.projectForm.controls['state'].value.id,
              countryId: this.projectForm.controls['country'].value.id.id,
              name: this.projectForm.controls['state'].value.name
          },
          cityDetails: {
              id: this.projectForm.controls['state'].value.id,
              regionId: this.projectForm.controls['city'].value.id,
              name: this.projectForm.controls['city'].value.name
          },
          defaultLocation: true
      }
  ],
 
  address1: "string",
  address2: "string",
  address3: "string",
  address4: "string"
}
  let data={
    stakeHolderTypeId:this.projectForm.controls['stakeholderType'].value,
    companyName:this.projectForm.controls['companyName'].value,
contactPerson:this.projectForm.controls['contactPerson'].value,
landPhone:this.projectForm.controls['landPhone'].value,
mobileNumber:this.projectForm.controls['mobileNumber'].value,
address:this.projectForm.controls['address'].value,
country:this.projectForm.controls['country'].value.id,
state:this.projectForm.controls['state'].value.id,
city:this.projectForm.controls['city'].value.id,
area:this.projectForm.controls['area'].value,
establishedYear:this.projectForm.controls['establishedYear'].value,
pinCode:this.projectForm.controls['pinCode'].value,
email:this.projectForm.controls['email'].value,
websiteLink:this.projectForm.controls['websiteURL'].value,

locationPin:this.projectForm.controls['locationPin'].value,
protfolioInfo: {
  tagLine: this.projectForm.controls['tagLine'].value,
  description: this.projectForm.controls['tagLineDesc'].value,
  uniqueSellingPropositions: usp,
  servicesOffered: [
    "string"
]},
showReelLink:this.projectForm.controls['showReelLink'].value,

whychooseus1:this.projectForm.controls['whychooseus1'].value,
whychooseus2:this.projectForm.controls['whychooseus2'].value,
whychooseus3:this.projectForm.controls['whychooseus3'].value,
whychooseus4:this.projectForm.controls['whychooseus4'].value,
whychooseus5:this.projectForm.controls['whychooseus5'].value,
processAndApproach1:this.projectForm.controls['processAndApproach1'].value,
processAndApproach2:this.projectForm.controls['processAndApproach2'].value,
processAndApproach3:this.projectForm.controls['processAndApproach3'].value,
processAndApproach4:this.projectForm.controls['processAndApproach4'].value,
processAndApproach5:this.projectForm.controls['processAndApproach5'].value,
processAndApproach6:this.projectForm.controls['processAndApproach6'].value,
processAndApproach7:this.projectForm.controls['processAndApproach7'].value,
processAndApproach8:this.projectForm.controls['processAndApproach8'].value,
projects:projectList

  }
  payload.append('stakeHolderDetails',JSON.stringify(data1))
  payload.append('companyLogo',this.projectForm.controls['companyLogo'].value)
  payload.append('regDoc',this.projectForm.controls['regDoc'].value)
  payload.append('gstReg',this.projectForm.controls['gstReg'].value)
  payload.append('factoryLicence',this.projectForm.controls['factoryLicence'].value)
  payload.append('bannerImage1',this.projectForm.controls['bannerImage1'].value)
  payload.append('bannerImage2',this.projectForm.controls['bannerImage2'].value)
  payload.append('cardImage1',this.projectForm.controls['cardImage1'].value)
  payload.append('cardImage2',this.projectForm.controls['cardImage2'].value)
  payload.append('cardImage3',this.projectForm.controls['cardImage3'].value)
  payload.append('cardImage4',this.projectForm.controls['cardImage4'].value)
  payload.append('cardImage5',this.projectForm.controls['cardImage5'].value)
  let i = 0; // Project index
  

  

//   this.projects().controls.forEach((proj)=>{

//     console.log(proj.value)
//     projectList.push(project)
//     let j=0
//     console.log(this.getImages(i))
//     this.getImages(i).controls.forEach((img)=>{
//       const imageArray = this.projects().at(i).get('imageArray')?.value; // Get the entire array
// const imageAtIndexJ = imageArray[j];
// console.log(imageAtIndexJ)
// console.log(JSON.stringify(imageAtIndexJ))
//     payload.append('project-'+i+'-'+j,imageAtIndexJ.image)
//    j++;
//   })
//   projectList=[];
//   i++
//   })

  for (const [key, value] of (payload as any).entries()) {
    console.log(`${key}:`, value);
  }
  
  const request: RequestPayLoadFormat = {

    api: 'ADD_STAKEHOLDER',

    method: 'postFile',

    type: 'API',

    loader: true,

    formData: payload,

    hideErrorMessage: false
  };

console.log(request)

  this.http.API_REQUEST(request).subscribe((response: any) => {


    if (response) {
      console.log(response)
      let listData:any[]=[]
      response.forEach((data:any)=>{
       listData.push({value:data.name,id:data.id})
      })
      
      this.countryList=listData;
  
    } 
  })
} catch (error) { console.error(error) }
// }
}

getCountry() {
  try {

    let payLoad: any = {};



    const request: RequestPayLoadFormat = {

      api: 'GET_COUNTRY',

      method: 'post',

      type: 'API',

      loader: true,

      payLoad: payLoad,

      hideErrorMessage: false
    };

console.log(request)

    this.http.API_REQUEST(request).subscribe((response: any) => {


      if (response) {
        console.log(response)
        let listData:any[]=[]
        response.forEach((data:any)=>{
         listData.push({value:data.name,id:data})
        })
        
        this.countryList=listData;
        console.log(this.countryList)
        // const ArchitectList=[...new Set(response.map((item:category) => item.stakeHolderType))];
        // console.log(ArchitectList)
        // const groupList=[...new Set(response.map((item:category) => item.stakeHolderType))];
        // console.log(groupList)
        // let categorydict : { [key: string]: any[] } = {};
        // groupList.forEach((data)=>{
        //  categorydict[data] = [];
        // })
        // const apiResponse=response;
        // apiResponse.forEach((item)=>{
        //   if (categorydict.hasOwnProperty(item.stakeHolderType)) {
        //     categorydict[item.stakeHolderType].push(item); // Push the item to the corresponding key's array
        //   }
        // })
        // console.log(categorydict)
    
      } 
    })
  } catch (error) { console.error(error) }
}
getCity(state:any) {
  try {

    let payLoad: any = {};


    const request: RequestPayLoadFormat = {
      loadURL: 'https://inweaver-dev-function.azurewebsites.net/api/Config/Location/City/List/' + state.id,

      method: 'post',
      //  paramVal:country.id,
      type: 'API',

      loader: true,

      payLoad: payLoad,

      hideErrorMessage: false,
      api: ''
    };


console.log(request)
    this.http.API_REQUEST(request).subscribe((response: any) => {


      if (response) {
        console.log(response)
        let listData:any[]=[]
        
        response.forEach((data:any)=>{
          listData.push({value:data.name,id:data.id})
        })
        
        this.cityList=listData;
        // response.forEach((data:any)=>{
        //  listData.push({value:data.name,id:data.countryCode})
        // })
        
        // this.countryList=listData;
        // console.log(this.countryList)
        // const ArchitectList=[...new Set(response.map((item:category) => item.stakeHolderType))];
        // console.log(ArchitectList)
        // const groupList=[...new Set(response.map((item:category) => item.stakeHolderType))];
        // console.log(groupList)
        // let categorydict : { [key: string]: any[] } = {};
        // groupList.forEach((data)=>{
        //  categorydict[data] = [];
        // })
        // const apiResponse=response;
        // apiResponse.forEach((item)=>{
        //   if (categorydict.hasOwnProperty(item.stakeHolderType)) {
        //     categorydict[item.stakeHolderType].push(item); // Push the item to the corresponding key's array
        //   }
        // })
        // console.log(categorydict)
    
      } 
    })
  } catch (error) { console.error(error) }
}
getState(country:any) {
  try {

    let payLoad: any = {};



    const request: RequestPayLoadFormat = {
      loadURL: 'https://inweaver-dev-function.azurewebsites.net/api/Config/Location/Region/List/' + country.id.id,

      method: 'post',
      //  paramVal:country.id,
      type: 'API',

      loader: true,

      payLoad: payLoad,

      hideErrorMessage: false,
      api: ''
    };


console.log(request)
    this.http.API_REQUEST(request).subscribe((response: any) => {


      if (response) {
        console.log(response)
        let listData:any[]=[]
        
        response.forEach((data:any)=>{
          listData.push({value:data.name,id:data.id})
        })
        
        this.stateList=listData;
        // response.forEach((data:any)=>{
        //  listData.push({value:data.name,id:data.countryCode})
        // })
        
        // this.countryList=listData;
        // console.log(this.countryList)
        // const ArchitectList=[...new Set(response.map((item:category) => item.stakeHolderType))];
        // console.log(ArchitectList)
        // const groupList=[...new Set(response.map((item:category) => item.stakeHolderType))];
        // console.log(groupList)
        // let categorydict : { [key: string]: any[] } = {};
        // groupList.forEach((data)=>{
        //  categorydict[data] = [];
        // })
        // const apiResponse=response;
        // apiResponse.forEach((item)=>{
        //   if (categorydict.hasOwnProperty(item.stakeHolderType)) {
        //     categorydict[item.stakeHolderType].push(item); // Push the item to the corresponding key's array
        //   }
        // })
        // console.log(categorydict)
    
      } 
    })
  } catch (error) { console.error(error) }
}
getServiceProvider() {
  try {

    let payLoad: any = {};



    const request: RequestPayLoadFormat = {

      api: 'GET_SERVICE_PROVIDER',

      method: 'post',

      type: 'API',

      loader: true,

      payLoad: payLoad,

      hideErrorMessage: false
    };

console.log(request)

    this.http.API_REQUEST(request).subscribe((response: any) => {


      if (response) {
        console.log(response)
        let listData:any[]=[]
        response.forEach((data:any)=>{
         listData.push({value:data.stakeHolderType,id:data.id})
        })
        
        this.roles=listData;
      } 
    })
  } catch (error) { console.error(error) }
}
removeProject(index: number): void {
  this.projects().removeAt(index);
}
selectedRoleEvent(event:any){
  
  this.selectedRole=[(event)];
  console.log(this.selectedRole)
  this.projectForm.patchValue({stakeholderType:event.id})
  console.log(this.projectForm)
}
selectedRoleTypeEvent(event:any){
  
  this.selectedRoleType=[event.value];

  if(this.selectedRoleType[0]=="Admin"){
this.roles=this.AdminRoles;
  }
  else if(this.selectedRoleType[0]=="Service Provider")
  {
    this.getServiceProvider();
  }
}
selectedCountryEvent(country:any){
  console.log(country)
  this.projectForm.patchValue({country:country})
  this.getState(country)
}
selectedStateEvent(state:any){
  console.log(state)
  this.getCity(state)
  this.projectForm.patchValue({state:state})
}
selectedCityEvent(city:any)
{
console.log(city)
this.projectForm.patchValue({city:city})
this.getCity(city)
}

selectedFeaturedEvent(event:any,projectIndex:any){
  
  this.projects().at(projectIndex).patchValue({featured:event.value})
  console.log(this.projects)
  
}

onFileUpload(event:any,type:any){
  
  console.log(event?.target.files[0].name)
  if (this.projectForm.contains(type)) {
    const patchObject = { [type]: event.target.files[0] };
    this.projectForm.patchValue(patchObject);
 

}

}
showToaster(){
  this.toasterClass="show"
}
closeToaster(){
  this.toasterClass="hide" 
}
}