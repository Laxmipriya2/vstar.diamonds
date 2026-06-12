function submitForm(event)
{
    event.preventDefault();

    let name =
    document.getElementById("name").value;

    alert(
    "Thank You " +
    name +
    "! We will contact you soon."
    );

    document
    .getElementById("contactForm")
    .reset();
}