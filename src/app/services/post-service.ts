import { Injectable } from '@angular/core';
import { Post } from '../models/post';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root',
})

export class PostService {

  private STORAGE_KEY = 'posts';

  private _posts: Post[] = [];

  constructor() { }

  async loadPosts() {

    const { value } = await Preferences.get({
      key: this.STORAGE_KEY
    });

    this._posts = value ? JSON.parse(value) : [];
  }

  async savePosts() {

    await Preferences.set({
      key: this.STORAGE_KEY,
      value: JSON.stringify(this._posts)
    });
  }

  async addPost(p: Post) {

    this._posts.push(p);

    await this.savePosts();
  }

  getPosts(): Post[] {
    return this._posts;
  }

  async deletePost(id: number) {

    this._posts = this._posts.filter(p => p.id !== id);

    await this.savePosts();
  }
}