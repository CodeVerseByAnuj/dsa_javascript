let arr = [1, 2, 2, 2, 3, 4,4, 5];

let  newArr=[];

for(let i=0;i<arr.length;i++){
    let isDuplicate=false;
    for(let j=i+1;j<arr.length;j++){
        if(arr[i]===arr[j]){
           isDuplicate=true;
           break;
        }
    }
    if(isDuplicate){
        let isRepated=false;
        for(let k=0;k<newArr.length;k++){
           if(newArr[k]===arr[i]){
            isRepated=true;
            break;
           }
        }
        if(!isRepated){
          newArr.push(arr[i])
        }
       
    }
}

console.log(newArr)