import { BehaviorSubject } from "rxjs";

export class ShareDataService{
    constructor(){}
    private valueSource = new BehaviorSubject(false);
    currentValue = this.valueSource.asObservable();
    updateFlag(clicked : boolean){
        this.valueSource.next(true);
    }
}