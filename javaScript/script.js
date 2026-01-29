const qrcode=new QRCode(document.getElementById("qrcode"),{
    text:"www.frontendmentor.com",
    width:128,
    height:128,
    colorLight:"#3636f9",
    colorDark:"#ffffff",
    correctLevel:QRCode.CorrectLevel.H
})