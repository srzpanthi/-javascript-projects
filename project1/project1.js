const countDisplay= document.querySelector('#count')
const reset= document.querySelector('#reset')
const increase= document.querySelector('#increase')
const decrease= document.querySelector('#decrease')

let count=0;
function counterUpdate(){
    countDisplay.textContent=count
    if(count<0){
        countDisplay.style.color="red"
    }else if(count>0){
        countDisplay.style.color="green"

    }else{
        countDisplay.style.color="black"

    }
}


increase.addEventListener('click', function(){
    count++;
    counterUpdate()
})

decrease.addEventListener('click', function(){
    count--
    counterUpdate()
})

reset.addEventListener('click', function(){
    count=0
    counterUpdate()
})