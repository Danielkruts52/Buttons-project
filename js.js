$(()=>{
    async function JSON() {
        let promices = await fetch("./data.json")
        let data = await promices.json()
        
        $("#collapse").click(()=>{
            let random = Math.floor(Math.random()*data.length)
            $("h1").text(data[random].quote)
        })
    }
    JSON()
    async function JSON2() {
        let promices = await fetch("./data2.json")
        let data = await promices.json()
        
        $("#random").click(()=>{
            let random = Math.floor(Math.random()*data.length)
            $("body").css("background-color",data[random].color)
        })
    }
    JSON2()
    $("#blue").click(()=> { 
        $("body").css("background-color", "blue");
        
    });
    $("#red").click(()=> { 
       $("button").toggleClass("red_button");
        
    });
    $("#round").click(()=> { 
       $("button").toggleClass("radius");
        
    });
    $("#scale").click(() => {
    $("button").css({
        transform: "scale(1.1)"
    });

    // Через 0.3 секунды восстанавливаем первоначальный размер
    setTimeout(() => {
        $("button").css({
            transform: "scale(1)"
        });
    }, 300); // Задержка 3 секунды (3000 мс)
});
$("#round_max").click(()=> { 
       $("button").toggleClass("round");
        
    });
$("#red_text").click(()=> { 
       $("h1").toggleClass("text_red");
        
    });
    $("#strange").click(()=> { 
      $("h1").toggleClass("strange")
      
})
$("#Among_Us").click(()=> { 
      $("#Among_Us").toggleClass("Among_Us")
      
})


})