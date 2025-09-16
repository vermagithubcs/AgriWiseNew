export default function GoogleMapEmbed() {
    return (
      <div className="w-full h-96 rounded-2xl overflow-hidden shadow">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28497.770665671167!2d75.80164907431644!3d26.769213800000013!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396dc911ae6baf8f%3A0xf6b638db669c497b!2sJagannath%20University%20Jaipur%20(Sitapura%20Campus)%20-%20JU%20University!5e0!3m2!1sen!2sin!4v1758050366250!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    );
  }
  