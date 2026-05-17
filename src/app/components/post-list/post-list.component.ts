import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { Post } from 'src/app/models/post';
import { IonList, IonItem, IonLabel, IonButton, IonIcon, IonImg } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { trashOutline } from 'ionicons/icons';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-post-list',
  templateUrl: './post-list.component.html',
  styleUrls: ['./post-list.component.scss'],
  standalone: true,
  imports: [IonList, IonItem, IonLabel, IonButton, IonIcon, CommonModule, FormsModule, IonImg]
})

export class PostListComponent implements OnInit {
  @Input() posts: Post[] = [];

  @Output() deletePost = new EventEmitter<number>();

  constructor() {

    addIcons({ trashOutline });
  }

  ngOnInit() { }

  borrarPost(id: number) {
    this.deletePost.emit(id);

  }

}
