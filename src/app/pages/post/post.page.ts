import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonFab, IonFabButton, IonIcon, IonModal, IonButton } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { add, settingsOutline } from 'ionicons/icons';
import { RouterModule } from '@angular/router';
import { Post } from 'src/app/models/post';
import { PostService } from 'src/app/services/post-service';
import { PostListComponent } from 'src/app/components/post-list/post-list.component';

@Component({
  selector: 'app-post',
  templateUrl: './post.page.html',
  styleUrls: ['./post.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonFab,
    IonFabButton, IonIcon, RouterModule, PostListComponent, IonModal, IonButton]
})

export class PostPage implements OnInit {

  isModalOpen = false;
  postIdToDelete: number | null = null;

  postList: Post[] = [];

  constructor(private postService: PostService) {

    addIcons({ settingsOutline, add });
  }

  async ngOnInit() {

    await this.postService.loadPosts();

    this.postList = this.postService.getPosts();
  }

  eliminarPost(id: number) {

    this.postIdToDelete = id;

    this.isModalOpen = true;
  }

  cerrarModal() {

    this.isModalOpen = false;

    this.postIdToDelete = null;
  }

  async confirmarEliminar() {

    if (this.postIdToDelete !== null) {

      await this.postService.deletePost(this.postIdToDelete);

      this.postList = this.postService.getPosts();
    }

    this.cerrarModal();
  }
}