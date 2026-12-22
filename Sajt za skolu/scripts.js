let forma = document.getElementById("kontaktForma");

forma.addEventListener("submit", function(event) {

    event.preventDefault();

    let ime = document.getElementById("ime").value;

    document.getElementById("rezultat").innerHTML =
        "Hvala " + ime + ", vaša poruka je poslata!";

    forma.reset();

});