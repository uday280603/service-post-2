import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Ipost } from '../../model/Ipost';
import { PostService } from '../../servicve/post.service';
import { SnackbarService } from '../../servicve/snackbar.service';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss'],
})
export class PostFormComponent implements OnInit {
  isInEditMode: boolean = false;
  editObjToPatch!: Ipost;

  @ViewChild('postForm') postForm!: NgForm;

  constructor(
    private _postService: PostService,
    private _snackBar: SnackbarService,
  ) {}

  ngOnInit(): void {
    this.geteditObj()

   
  }

  onAddPost() {
    if (this.postForm.valid) {
      let NEW_OBJ: Ipost = {
        ...this.postForm.value,
        postId: Date.now(),
      };
      this._postService.createNewPost(NEW_OBJ).subscribe({
        next: (data) => {
          this._snackBar.openSnackBar(data.msg);
          this.postForm.reset();
        },
        error: (err) => {
          this._snackBar.openSnackBar(err);
        },
      });
    }
  }

  geteditObj() {
    this._postService.editObjObs.subscribe({
      next: (data) => {
        this.postForm.form.patchValue(data);
        this.isInEditMode = true;
        this.editObjToPatch = data;
      },
    });
  }

  onUpdate(){
     if (this.postForm.valid) {
      let UPDATED_OBJ: Ipost = {
        ...this.postForm.value,
        postId: this.editObjToPatch.postId,
      };
      console.log(UPDATED_OBJ);
      
      this._postService.onUpdatedPost(UPDATED_OBJ).subscribe({
        next: (data) => {
          this._snackBar.openSnackBar(data.msg);
          this.postForm.reset();
          this.isInEditMode = false
        },
        error: (err) => {
          this._snackBar.openSnackBar(err);
        },
      });
    }

  }
}
