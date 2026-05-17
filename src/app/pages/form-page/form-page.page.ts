import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonHeader, IonTitle, IonToolbar,
  IonButtons, IonBackButton, IonButton, IonTextarea, IonLabel, IonItem, IonIcon, IonInput, IonText, IonImg
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { cameraOutline } from 'ionicons/icons';
import { Camera, CameraResultType } from '@capacitor/camera';
import { PostService } from 'src/app/services/post-service';
import { Post } from 'src/app/models/post';

@Component({
  selector: 'app-form-page',
  templateUrl: './form-page.page.html',
  styleUrls: ['./form-page.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule,
    FormsModule, IonButtons, IonBackButton, IonButton, IonTextarea, IonLabel, IonItem, IonIcon, IonInput, IonText, IonImg]
})

export class FormPagePage implements OnInit {

  tituloSrt: string = ""
  imagenSeleccionada: string = "";
  descripcionSrt: string = ""

  constructor(private postService: PostService) {

    addIcons({ cameraOutline });
  }

  async tomarFoto() {

    const image = await Camera.getPhoto({
      quality: 90,
      allowEditing: false,
      resultType: CameraResultType.DataUrl
    });

    this.imagenSeleccionada = image.dataUrl || "";

  }

  async guardarPost() {

    const nuevoPost = new Post(
      Date.now(),
      this.tituloSrt,
      this.imagenSeleccionada,
      this.descripcionSrt
    );

    await this.postService.addPost(nuevoPost);

    this.tituloSrt = "";
    this.descripcionSrt = "";
    this.imagenSeleccionada = "";
  }


  ngOnInit() {
  }

}
