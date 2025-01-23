import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { HttpResponse, HttpEventType } from '@angular/common/http';
import {
  FormControl,
  FormArray,
  FormBuilder,
  Validators,
  FormsModule,
} from '@angular/forms';
import { CommonModule } from '@angular/common';

// import { fileExtensionValidator } from './file-extension-validator';
// import { FileUploadService } from './wl-file-upload.service';

@Component({
  selector: 'app-iw-file-upload',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './iw-file-upload.component.html',
  styleUrl: './iw-file-upload.component.scss'
})
export class IwFileUploadComponent {
  @Input() isDirectory: boolean=false;
  @Input() acceptedFiles: string = 'image/*';
  @Input() required: boolean=false;
  @Input() noFile: boolean=false;
  @Input() message: string="";
  @Input() validationMessage: any;
  @Input('percentCompleted') percentCompleted: number = 0;
  @Input() isSubmitted: boolean = true;
  @Input() label: any;
  @Input() size: any;
  @Input() value: any;
  @Input('isUploadComplete') isUploadComplete!: boolean;
  percentage = '100';
  showDelete = false;
  @Output() selectedFile = new EventEmitter<File>();
  model!: string;
  inputValue: any;
  fileSelected: Boolean = false;
  @ViewChild('labelImport')
  labelImport!: ElementRef;
  constructor() {}
  ngOnInit(): void {
  
  }

  onValueChange(files: any) {
    
    this.selectedFile.emit(files);
    this.fileSelected = true;
    this.showDelete = false;
  }

  deleteFile() {
    this.model = '';
    this.fileSelected = false;
    this.showDelete = false;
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
}
