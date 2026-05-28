import { Injectable } from '@angular/core';
import { Ipost, Ires } from '../model/Ipost';
import { Observable, Observer, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PostService {

  private emitEditObjSub$ : Subject<Ipost> = new Subject<Ipost>();
  // editObjObs : Observable<Ipost> = this.emitEditObjSub$.asObservable()
  editObjObs: Observable<Ipost> = this.emitEditObjSub$.asObservable()
  postArr: Ipost[] = [
    {
      postId: 1,
      title: 'Angular',
      description:
        'Learning CRUD operations using Angular services and components',
    },
    {
      postId: 2,
      title: 'Spring',
      description: 'Building REST APIs using Spring Boot and MySQL',
    }
  ];

  constructor() {}

  fetchAll(): Observable<Ipost[]> {
    return of(this.postArr);
  }

  createNewPost(newObj: Ipost): Observable<Ires<Ipost>> {
    this.postArr.unshift(newObj);
    return of({
      msg: `The new post with id ${newObj.postId} is added successfully..!`,
      data: newObj,
    });
  }

  emitEditObj(editObj : Ipost){
    this.emitEditObjSub$.next(editObj)
  }

  onUpdatedPost(updatedObj : Ipost) : Observable<Ires<Ipost>>{
    let GETINDEX = this.postArr.findIndex(p => p.postId ===  updatedObj.postId);
    this.postArr[GETINDEX] = updatedObj;
    return of({
      msg : `The post with id ${updatedObj.postId} is Updated Successfully...!`,
      data : updatedObj
    })

  }

  onRemove(removeId : number) : Observable<Ires<Ipost>>{
    let GETINDEX = this.postArr.findIndex(p => p.postId ===  removeId);
   let arr =  this.postArr.splice(GETINDEX,1);
   return of({
    msg : `The post with id ${removeId} is Removed Successfully..!`,
    data : arr[0]
   })

  }
}
