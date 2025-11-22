
let keys = document.querySelectorAll('.key, .blackkey')

keys.forEach(function(key){
    key.addEventListener('click', function(){
        let aud = new Audio(`./Sounds/${key.dataset.sound}.mp3`)
        aud.play()
    })
   
})
