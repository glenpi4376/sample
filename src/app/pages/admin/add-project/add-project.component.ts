import { Component } from '@angular/core';
import { IwTextboxComponent } from '../../../components/iw-textbox/iw-textbox.component';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { IwButtonComponent } from '../../../components/iw-button/iw-button.component';
import { IwMultiSelectComponent } from '../../../components/iw-multi-select/iw-multi-select.component';
import { IwTextareaComponent } from '../../../components/iw-textarea/iw-textarea.component';
import { IwFileUploadComponent } from '../../../components/iw-file-upload/iw-file-upload.component';
import { CommonServiceLayerService, RequestPayLoadFormat } from '../../../../services/common-service-layer.service';
import { Config } from '../config/config';
import { ToasterService } from '../../../services/toaster.service';

interface country{value:any,id:any}
interface ProjectType {
  id: number;
  label: string;
  selected: boolean;
  value: string;
}
@Component({
  selector: 'app-add-project',
  standalone: true,
  imports: [IwTextboxComponent,CommonModule,ReactiveFormsModule,FormsModule,IwButtonComponent,IwMultiSelectComponent,IwTextareaComponent,IwFileUploadComponent],
  templateUrl: './add-project.component.html',
  styleUrl: './add-project.component.scss'
})
export class AddProjectComponent {
isSubmitted=false;
 servicesofferedselected: any[] = [];
selectedCheckboxes: any[] = [];
selectedState:Array<any> = [];
selectedCity:Array<any> = [];
selectedCountry:Array<any> = [];
rolesType=[
// { value: 'Admin', id: 'Admin' },
{ value: 'Service Provider', id: 'Service Provider' },
];
categoryList=[
  {value:'Select',id:'Select'},
  {value:'Select Plus',id:'Select Plus'},
  {value:'Luxury',id:'Luxury'},
  {value:'Luxury Plus',id:'Luxury Plus'}
]
AdminRoles=[
  { value: 'Super Admin', id: 'Super Admin' },
  { value: 'Content Admin', id: 'Content Admin' },
  { value: 'Finance Admin', id: 'Finance Admin' },
  { value: 'Account Manager', id: 'Account Manager' },
];
areaList:any=[];
selectedFeatured:Array<any> = [];
featuredList=[{value:'Yes',id:'Yes'},{value:'No',id:'No'}]
projTypeList: ProjectType[] = [];
serviceProviderRoles=[
  { value: 'Interior Designers', id: 'Interior Designers' },
  { value: 'Turnkey Contractors', id: 'Turnkey Contractors' },
  { value: 'Consultants', id: 'Consultants' },
  { value: 'Project Manager', id: 'Project Manager' },
  { value: 'Legal Consultant', id: 'Legal Consultant' },
  { value: 'Cost Consultant', id: 'Cost Consultant' },
]
countryList:Array<any> = [];
selectedArea:Array<any> = [];
servicesOfferedList:Array<any> = [];;
stateList:Array<any> = [];;
cityList:Array<any> = [];;
roles:Array<any> = [];
projType:any;
selectedRoleType: Array<any> = [];
selectedRole: Array<any> = [];
selectedCategory: Array<any> = [];
files: File[] = [];  // Store the dropped files
isDragging: boolean = false;  // Track if the file is being dragged over the drop zone
projectForm: FormGroup
servieslist = [
  {
    id: 1,
    title: 'service1',
    checked: true,
  },
  {
    id: 2,
    title: 'service2',
    checked: false,
  },
  {
    id: 3,
    title: 'service3',
    checked: true,
  },
  {
    id: 4,
    title: 'service4',
    checked: false,
  },
]
ratingOptions = [
  { value: '1', id: '1' },
  { value: '2', id: '2' },
  { value: '3', id: '3' },
  { value: '4', id: '4' },
  { value: '5', id: '5' }
];
selectedRating: Array<any> = [];

constructor(private fb: FormBuilder,private http: CommonServiceLayerService, private toasterService: ToasterService) {
      this.projectForm = this.fb.group({
        stakeholderType:['',Validators.required],
        companyName:['',Validators.required],
        contactPerson:[''],
        mobile1:[''],
        category:[''],
        projType:[''],
        mobile2:[''],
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
        services: this.fb.array([]),
        servicesOffered: [''],
        rating: ['', Validators.required],
        annualTover:[''],
        gstNo:[''],
        tagLine:[''],
        tagLineDesc:[''],
        cardTitle: [''],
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
  this.getProjectType();
  this.getServicesOffered();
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
    projectType: [''],
    projectValue:  [''],
    projectRating: [''],
    projectDescription:  [''],
    executedViaApp: [''],
    featured:  [''],
    projType:[''],
    imageArray: this.fb.array([
      this.fb.group({
        image: [''] // Correct way to add an object with an 'image' control inside the array
      })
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
  const project = this.projects().at(projIndex) as FormGroup; // Ensure it's a FormGroup
  const imageArray = project.get('imageArray') as FormArray; // Get the FormArray

  if (imageArray) {
    imageArray.push(
      this.fb.group({
        image: [''] // Adding a new image control
      })
    );
  } else {
    console.error("imageArray is undefined for project at index", projIndex);
  }
}

addnewproj(){
  this.addProjectsArray()
 // this.initializecheckbox()


}
initializecheckbox() {
  const servicesArray = this.projectForm.get('services') as FormArray;
  this.checkboxes.forEach(cb => {
    servicesArray.push(this.createCheckboxGroup(cb));
  });
}
get services(): FormArray {
  return this.projectForm.get('services') as FormArray;
}
patchservicesCheckboxValues(updatedValues: any[]) {
  updatedValues.forEach(updatedCheckbox => {
    const index = this.services.controls.findIndex(ctrl => ctrl.value.id === updatedCheckbox.id);
    if (index !== -1) {
      this.services.at(index).patchValue(updatedCheckbox);
    }
  });
  console.log(this.projectForm)
}
// Create a FormGroup for each checkbox
getSelectedCheckboxes() {
  
  this.services.value.forEach((data:any)=>{
    this.servicesofferedselected.push(data.value)})
  const selectedServices = this.services.value
    .filter((service: any) => service.selected) // Get only selected checkboxes
    .map((service: any) => ({ id: service.id, value: service.label })); // Extract only id and label

  console.log(selectedServices); // Log the filtered array
  return this.servicesofferedselected;
}
createCheckboxGroup(checkbox: any) {
  
  return this.fb.group({
    id: [checkbox.id],
    label: [checkbox.label],
    selected: [checkbox.selected]
  });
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
  this.isSubmitted = true;
  
  console.log(this.projectForm) 
  if (this.projectForm.valid) {
    try {
      console.log(this.projectForm.value);
      let payload= new FormData();
      let projectList:any=[];
      let project={}
      this.projects().controls.forEach((elt)=>{
        console.log(elt.value)
       // project={ images:[],executedViaApp:true,projectType:elt.value.projectType,projectTitle:elt.value.projectTitle,projectDescription:elt.value.projectDescription,featured:(elt.value.featured).toLowerCase() == 'true'}
        
       project={ images:[],executedViaApp:true,projectValue:0,projectType:elt.value.projectType,projectTitle:elt.value.projectTitle,projectDescription:elt.value.projectDescription,featured:(elt.value.featured).toLowerCase() == 'true'}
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

    console.log(this.projectForm)

     let data1={
      stakeHolderTypeId: this.projectForm.controls['stakeholderType'].value ,
      companyName:this.projectForm.controls['companyName'].value,
      gsT_reg_number: this.projectForm.controls['gstNo'].value,
      cardTitle: this.projectForm.controls['cardTitle'].value,
      estd_year: parseInt(this.projectForm.controls['establishedYear'].value),
      mobileNumber2:this.projectForm.controls['mobile2'].value,
    mobileNumber1:this.projectForm.controls['mobile1'].value,
      websiteLink: this.projectForm.controls['websiteURL'].value,
      personOfContact: this.projectForm.controls['contactPerson'].value,
      anualTurnover: parseInt(this.projectForm.controls['annualTover'].value),
       projectType:[this.projectForm.controls['projType'].value],
      // projectType:['Commercial'],
      style:["Contemporary"],
      starRating: parseInt(this.projectForm.controls['rating'].value)? parseInt(this.projectForm.controls['rating'].value):0,
      protfolioInfo: {
          tagLine: this.projectForm.controls['tagLine'].value,
          description: this.projectForm.controls['tagLineDesc'].value,
          showreelURL:this.projectForm.controls['showReelLink'].value,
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
           servicesOffered: this.projectForm.controls['servicesOffered'].value.split(', ').filter(Boolean)
          },
      projects: projectList,
      // imagesForCards: [
          
      // ],
      // ranking: 0,
     
      // budgets: [
      //     {
      //         rate: 0,
      //         currency: "string"
      //     }
      // ],



      areaDetails: [
          {
              locationId: this.projectForm.controls['locationPin'].value,
              areaName: this.projectForm.controls['area'].value,
              zipCode: this.projectForm.controls['pinCode'].value
          }
      ],
      name: this.projectForm.controls['companyName'].value,
      email: this.projectForm.controls['email'].value,

      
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
                  id: this.projectForm.controls['city'].value.id,
                  regionId: this.projectForm.controls['state'].value.id,
                  name: this.projectForm.controls['city'].value.name
              },
              defaultLocation: true
          }
      ],
     
      address1:this.projectForm.controls['address'].value,
      address2:"string",
      address3:"string",
      address4:"string"
    }
    //   let data={
    //     stakeHolderTypeId:this.projectForm.controls['stakeholderType'].value,
    //     companyName:this.projectForm.controls['companyName'].value,
    // contactPerson:this.projectForm.controls['contactPerson'].value,
    // landPhone:this.projectForm.controls['mobile1'].value,
    // mobileNumber:this.projectForm.controls['mobile2'].value,
    // address1:this.projectForm.controls['address'].value,
    // country:this.projectForm.controls['country'].value.id,
    // state:this.projectForm.controls['state'].value.id,
    // city:this.projectForm.controls['city'].value.id,
    // area:this.projectForm.controls['area'].value,
    // establishedYear:this.projectForm.controls['establishedYear'].value,
    // pinCode:this.projectForm.controls['pinCode'].value,
    // email:this.projectForm.controls['email'].value,
    // websiteLink:this.projectForm.controls['websiteURL'].value,

    // locationPin:this.projectForm.controls['locationPin'].value,
    // anual_Turnover:this.projectForm.controls['annualTover'].value,
    // gsT_reg_number:this.projectForm.controls['gstNo'].value,
    // protfolioInfo: {
    //   tagLine: this.projectForm.controls['tagLine'].value,
    //   description: this.projectForm.controls['tagLineDesc'].value,
    //   uniqueSellingPropositions: usp,
    //   servicesOffered: this.getSelectedCheckboxes()},
    // showReelLink:this.projectForm.controls['showReelLink'].value,

    // whychooseus1:this.projectForm.controls['whychooseus1'].value,
    // whychooseus2:this.projectForm.controls['whychooseus2'].value,
    // whychooseus3:this.projectForm.controls['whychooseus3'].value,
    // whychooseus4:this.projectForm.controls['whychooseus4'].value,
    // whychooseus5:this.projectForm.controls['whychooseus5'].value,
    // processAndApproach1:this.projectForm.controls['processAndApproach1'].value,
    // processAndApproach2:this.projectForm.controls['processAndApproach2'].value,
    // processAndApproach3:this.projectForm.controls['processAndApproach3'].value,
    // processAndApproach4:this.projectForm.controls['processAndApproach4'].value,
    // processAndApproach5:this.projectForm.controls['processAndApproach5'].value,
    // processAndApproach6:this.projectForm.controls['processAndApproach6'].value,
    // processAndApproach7:this.projectForm.controls['processAndApproach7'].value,
    // processAndApproach8:this.projectForm.controls['processAndApproach8'].value,
    // projects:projectList

    //   }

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
      payload.append('rating', this.projectForm.controls['rating'].value)
      if(this.projectForm.controls['projects'].value.length > 0 ){
        this.projectForm.controls['projects'].value.forEach((project:any,i:number)=>{
          if(project.imageArray.length > 0){
            project.imageArray.forEach((img:any,j:number)=>{
              payload.append('project-'+i+'-'+j,img.image)
                j++;
            })
          }
        })
      }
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
          
          // Add success message after successful form submission
          setTimeout(() => {
            this.toasterService.showSuccess('Project added successfully!');
          }, 500);
        } 
      }, (error) => {
        // Handle error case
        setTimeout(() => {
          this.toasterService.showError('Failed to add project. Please try again.');
        }, 500);
      })

    
      
    } catch (error) {
      // Add error message for failed submission
      this.toasterService.showError('Failed to add project. Please try again.');
    }
  } else {
    this.toasterService.showError('Please fill all mandatory fields');
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}
getProjectType() {
  try {
    let payLoad: any = {};
    const request: RequestPayLoadFormat = {
      api: 'GET_PROJECT_TYPE',
      method: 'post',
      type: 'API',
      loader: true,
      payLoad: payLoad,
      hideErrorMessage: false
    };

    this.http.API_REQUEST(request).subscribe((response: any) => {
      if (response) {
        let listData: ProjectType[] = [];
        response.forEach((data: any) => {
          listData.push({ 
            id: data.id,
            label: data.projectType, 
            selected: false,
            value: data.projectType 
          });
        });
        this.projTypeList = listData;
      }
    });
  } catch (error) { console.error(error) }
}

// Add new method to handle project type selection
selectProjectType(selectedType: ProjectType) {
  // Reset all selections
  this.projTypeList.forEach(type => {
    type.selected = type.id === selectedType.id;
  });
  
  // Update form value
  this.projectForm.patchValue({ projType: selectedType.value });
}

selectedProjTypeEvent(event: any, projectIndex: any) {
  // Reset all project types to unselected
  this.projTypeList.forEach((projType: ProjectType) => {
    projType.selected = false;
  });
  
  // Find and select the clicked project type
  const selectedProjType = this.projTypeList.find((projType: ProjectType) => projType.id === event.id);
  if (selectedProjType) {
    selectedProjType.selected = true;
  }
  
  // Update the form control value
  this.projects().at(projectIndex).patchValue({ projType: event.value });
}

getServicesOffered() {
  try {

    let payLoad: any = {};



    const request: RequestPayLoadFormat = {

      api: 'GET_SERVICES_OFFERED',

      method: 'get',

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
         listData.push({ id:data.id,label: data.serviceOffered, selected: false })
        })
        
        this.servicesOfferedList=listData;
        console.log(this.servicesOfferedList)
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
getCountry() {
  try {

    let payLoad: any = {};



    const request: RequestPayLoadFormat = {

      api: 'GET_COUNTRY',

      method: 'get',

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
getAreaList(stakeholderId:any) {
  try {

    let payLoad: any = {};



     const request: RequestPayLoadFormat = {
      loadURL: Config.BASE_POINT_API + 'Config/Location/Area/List/' + stakeholderId,

      method: 'get',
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
         listData.push({value:data.name,id:data})
        })
        
        this.areaList=listData;
        console.log(this.areaList)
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
      loadURL: Config.BASE_POINT_API + 'Config/Location/City/List/' + state.id,

      method: 'get',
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
      loadURL: Config.BASE_POINT_API + 'Config/Location/Region/List/' + country.id.id,

      method: 'get',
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

      method: 'get',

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
selectedCategoryEvent(event:any){
  
  this.selectedCategory=[(event)];
  console.log(this.selectedRole)
  this.projectForm.patchValue({category:event.id})
  console.log(this.projectForm)
}
selectedRoleEvent(event:any){
  
  this.selectedRole=[(event)];
  console.log(this.selectedRole)
  this.projectForm.patchValue({stakeholderType:event.id})
  console.log(this.projectForm)
  this.getAreaList(event.id);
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
selectedAreaEvent(area:any){
   this.projectForm.patchValue({area:area})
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
selectedProjType(event:any){
  this.projectForm.patchValue({projType:event.value})
}

onFileUpload(event:any,type:any){
  
  console.log(event?.target.files[0].name)
  if (this.projectForm.contains(type)) {
    const patchObject = { [type]: event.target.files[0] };
    this.projectForm.patchValue(patchObject);
 

}

}

ischecked: boolean = false
  checkAllTrades: boolean = false
  checkboxes = [
    { id:1,label: 'Commercial Spaces', selected: false },
    { id:2,label: 'Residential Interior Design', selected: false },
  ];

  toggleCheckboxAll(event:any) {
    const checked = event.target.checked;
    this.checkboxes.forEach(item => item.selected = checked);
  }

  singleCheckbox(event: Event, checkbox: any) {
    checkbox.selected = (event.target as HTMLInputElement).checked;
    
    // Get the labels of all selected checkboxes
    this.selectedCheckboxes = [...this.checkboxes];
    this.patchservicesCheckboxValues(this.selectedCheckboxes);
    
    // Update the form's services array
    const servicesArray = this.projectForm.get('services') as FormArray;
    if (checkbox.selected) {
      // Add the service if it's not already in the array
      if (!servicesArray.value.some((service: any) => service.id === checkbox.id)) {
        servicesArray.push(this.fb.group({
          id: [checkbox.id],
          label: [checkbox.label],
          selected: [true]
        }));
      }
    } else {
      // Remove the service if it's in the array
      const index = servicesArray.value.findIndex((service: any) => service.id === checkbox.id);
      if (index !== -1) {
        servicesArray.removeAt(index);
      }
    }
    
    // Update servicesOffered field with selected service labels
    const selectedServices = servicesArray.value.map((service: any) => service.label);
    this.projectForm.patchValue({
      servicesOffered: selectedServices.join(', ')
    });
    
    console.log('Form services:', servicesArray.value);
    console.log('Services Offered:', this.projectForm.get('servicesOffered')?.value);
  }

  // Add method to handle rating selection
  selectedRatingEvent(event: any) {
    this.selectedRating = [event];
    this.projectForm.patchValue({ rating: event.value });
  }
}