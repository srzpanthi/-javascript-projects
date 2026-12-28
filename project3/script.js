/* Html Element */
const clock= document.querySelector('#clock')
const dateDisplay= document.querySelector('#date')
const stopwatch= document.querySelector('#stopwatch')
const start=document.querySelector('#start')
const stop= document.querySelector('#stop')
const reset=document.querySelector('#reset')

/* Format Numbers */

function formatNumber(number)
{
    return String(number).padStart(2, '0')


}


/* Digital Clock */
function updateClock(){
    const now=new Date()
    let hours=now.getHours()
    let mins=now.getMinutes()
    let seconds=now.getSeconds()
    const period= hours>12?"PM":"AM"
    hours=hours%12||12

    clock.textContent=`${formatNumber(hours)}:${formatNumber(mins)}:${formatNumber(seconds)}:${period}`
    dateDisplay.textContent=now.toLocaleDateString('en-au',{
        weekday:'long',
        day:'numeric',
        month:'long',
        year:'numeric'

    })


}

updateClock()
setInterval(updateClock, 1000)




