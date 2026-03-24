function ContactForm() {
  return (
    <form className="contact-form">
      <input type="text" placeholder="Nom" />
      <input type="email" placeholder=" Email" />
      <textarea placeholder="Votre Message"></textarea>
      <button type="submit">Envoyer</button>
    </form>
  );
}

export default ContactForm;