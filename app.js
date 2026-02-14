// a tag of get attributes 

// let aman = document.querySelector('a')
// let url = aman.getAttribute('src')
// console.log(url)

// // input element set attributes

// let input = document.querySelector('#inp')
// let search = input.setAttribute('password','name')
// console.log(search)

// let el = document.createElement('div')
// el.append('p').innerText = 'you are the first one'

// let newHeading = document.createElement('h1')
// newHeading.innerHTML = '<h1>you are my first hero </h1'

// document.querySelector('body').prepend(newHeading)

// let btn = document.createElement('button')


// btn.innerText = 'click me'

// btn.style.backgroundColor = 'red'
// btn.style.color = 'white'

// document.body.append(btn)

// btn.addEventListener('dblclick',function(){
//     console.log('button was clicked')
// })

// let modebtn = document.querySelector('#mode')
// let currMode = 'light'

// modebtn.addEventListener('click',()=>{
//     if(currMode == 'dark'){
//         currMode = 'light'
//         document.querySelector('body').style.backgroundColor = 'white'
//     }else{
//         currMode = 'dark'
//         document.querySelector("body").style.backgroundColor = "black";
//     }

//     console.log(currMode)
// })

let changeMode = document.querySelector('#mode')
let p = document.querySelector('p')
let mouse = ''

changeMode.addEventListener('mouseover',()=>{
    console.log('mouse over')
    if (mouse == p) {
        mouse.remove(p)
    }else{
        mouse = p
    }
})