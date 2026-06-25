// Typing Animation

let text =
"Web Developer | Java Programmer | Problem Solver";

let i = 0;

function type()
{
    let typing =
    document.getElementById("typing");

    if(typing && i < text.length)
    {
        typing.innerHTML += text.charAt(i);

        i++;

        setTimeout(type,100);
    }
}

type();


// Counter Animation

let count = 0;

let counter =
setInterval(function()
{
    let element =
    document.getElementById("problemCount");

    if(element)
    {
        element.innerHTML = count;
    }

    count++;

    if(count > 100)
    {
        clearInterval(counter);
    }

},30);


// Open Certificate Image

function openImage(image)
{
    window.open(image);
}


// Scroll To Top

function topFunction()
{
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
}


// Contact Button

function contactMe()
{
    alert("Thank you for visiting my portfolio!");
}
