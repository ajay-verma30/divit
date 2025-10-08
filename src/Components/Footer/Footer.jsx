import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

function Footer() {
  return (
    <>
      <footer style={styles.footer}>
        <div style={styles.container}>
          <div style={styles.row}>
            {/* About Section */}
            <div style={styles.column}>
              <h5 style={styles.heading}>About Us</h5>
              <p style={styles.text}>
                We are dedicated to providing exceptional service and creating meaningful
                connections with our community. Your trusted partner for excellence.
              </p>
            </div>

            {/* Quick Links */}
            <div style={styles.columnSmall}>
              <h5 style={styles.heading}>Quick Links</h5>
              <ul style={styles.linkList}>
                <li><a href="#home" style={styles.link}>Home</a></li>
                <li><a href="#about" style={styles.link}>About</a></li>
                <li><a href="#services" style={styles.link}>Services</a></li>
                <li><a href="#contact" style={styles.link}>Contact</a></li>
              </ul>
            </div>

            {/* Services */}
            <div style={styles.columnSmall}>
              <h5 style={styles.heading}>Services</h5>
              <ul style={styles.linkList}>
                <li><a href="#consulting" style={styles.link}>Consulting</a></li>
                <li><a href="#support" style={styles.link}>Support</a></li>
                <li><a href="#resources" style={styles.link}>Resources</a></li>
                <li><a href="#blog" style={styles.link}>Blog</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div style={styles.column}>
              <h5 style={styles.heading}>Contact Us</h5>
              <ul style={styles.contactList}>
                <li style={styles.contactItem}>
                  <MapPin size={18} style={styles.icon} />
                  <span>123 Business Street, City, State 12345</span>
                </li>
                <li style={styles.contactItem}>
                  <Phone size={18} style={styles.icon} />
                  <span>+1 (555) 123-4567</span>
                </li>
                <li style={styles.contactItem}>
                  <Mail size={18} style={styles.icon} />
                  <span>info@example.com</span>
                </li>
              </ul>

              {/* Social Media Icons */}
              <div style={styles.socialContainer}>
                <a href="#facebook" style={styles.socialIcon} aria-label="Facebook">
                  <Facebook size={20} />
                </a>
                <a href="#twitter" style={styles.socialIcon} aria-label="Twitter">
                  <Twitter size={20} />
                </a>
                <a href="#instagram" style={styles.socialIcon} aria-label="Instagram">
                  <Instagram size={20} />
                </a>
                <a href="#linkedin" style={styles.socialIcon} aria-label="LinkedIn">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div style={styles.bottomBar}>
            <div style={styles.bottomLeft}>
              <p style={styles.copyright}>&copy; 2025 Your Company. All rights reserved.</p>
            </div>
            <div style={styles.bottomRight}>
              <a href="#privacy" style={styles.bottomLink}>Privacy Policy</a>
              <span style={styles.divider}>|</span>
              <a href="#terms" style={styles.bottomLink}>Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

const styles = {
  footer: {
    backgroundColor: '#556B2F',
    color: '#F5F5DC',
    fontFamily: 'Arial, sans-serif',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
  },
  row: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '30px',
    padding: '50px 0',
  },
  column: {
    minWidth: '250px',
  },
  columnSmall: {
    minWidth: '150px',
  },
  heading: {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    marginBottom: '15px',
    color: '#F5F5DC',
    borderBottom: '2px solid #6B8E23',
    paddingBottom: '8px',
  },
  text: {
    fontSize: '0.95rem',
    lineHeight: '1.6',
    color: '#E8E8D0',
  },
  linkList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  link: {
    color: '#E8E8D0',
    textDecoration: 'none',
    fontSize: '0.95rem',
    display: 'block',
    padding: '5px 0',
    transition: 'color 0.3s ease',
  },
  contactList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  contactItem: {
    display: 'flex',
    alignItems: 'flex-start',
    marginBottom: '12px',
    color: '#E8E8D0',
    fontSize: '0.95rem',
  },
  icon: {
    marginRight: '10px',
    flexShrink: 0,
    marginTop: '2px',
  },
  socialContainer: {
    display: 'flex',
    gap: '15px',
    marginTop: '20px',
  },
  socialIcon: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    backgroundColor: '#6B8E23',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#F5F5DC',
    textDecoration: 'none',
    transition: 'background-color 0.3s ease, transform 0.3s ease',
  },
  bottomBar: {
    borderTop: '1px solid #6B8E23',
    paddingTop: '20px',
    paddingBottom: '20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '15px',
  },
  bottomLeft: {
    flex: '1',
  },
  copyright: {
    margin: 0,
    fontSize: '0.9rem',
    color: '#E8E8D0',
  },
  bottomRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  bottomLink: {
    color: '#E8E8D0',
    textDecoration: 'none',
    fontSize: '0.9rem',
    transition: 'color 0.3s ease',
  },
  divider: {
    color: '#6B8E23',
  },
};

export default Footer;