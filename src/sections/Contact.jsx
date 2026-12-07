import { useState } from 'react';
import { SITE_CONFIG } from '../config/site';
import { AREAS } from '../data/areas';
import SectionHeading from '../components/ui/SectionHeading';
import FormField from '../components/ui/FormField';
import Button from '../components/ui/Button';
import Icon from '../components/ui/Icon';
import './Contact.css';

const INTEREST_OPTIONS = [
  { value: 'buying', label: 'Buying Residential Property' },
  { value: 'selling', label: 'Selling Residential Property' },
  { value: 'renting', label: 'Renting / Leasing' },
  { value: 'commercial', label: 'Commercial Land & Offices' },
  { value: 'investment', label: 'Real Estate Investment Advisory' },
  { value: 'property-management', label: 'Property Asset Management' },
  { value: 'overseas', label: 'Overseas Client Advisory' },
  { value: 'other', label: 'Other Inquiry' },
];

const BUDGET_OPTIONS = [
  { value: 'under-2cr', label: 'Under PKR 2 Crore' },
  { value: '2cr-5cr', label: 'PKR 2 Crore – 5 Crore' },
  { value: '5cr-10cr', label: 'PKR 5 Crore – 10 Crore' },
  { value: '10cr-plus', label: 'PKR 10 Crore+' },
  { value: 'flexible', label: 'Flexible / To Be Evaluated' },
];

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    interest: 'buying',
    area: 'DHA',
    budget: '2cr-5cr',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [errors, setErrors] = useState({});

  const { contact } = SITE_CONFIG;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
    if (submitError) setSubmitError('');
  };

  const validate = () => {
    const errs = {};
    if (!formState.name.trim()) errs.name = 'Please provide your full name';
    if (!formState.phone.trim()) errs.phone = 'Please provide your phone number';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      setSubmitError('Please complete the highlighted required fields.');
      return;
    }

    setSubmitting(true);
    setSubmitError('');

    const interestLabel = INTEREST_OPTIONS.find((o) => o.value === formState.interest)?.label || formState.interest;
    const budgetLabel = BUDGET_OPTIONS.find((o) => o.value === formState.budget)?.label || formState.budget;

    const messageText = `*New Website Inquiry — Taqwa Enterprises*
*Client:* ${formState.name}
*Phone:* ${formState.phone}
*Email:* ${formState.email || 'N/A'}
*Interest:* ${interestLabel}
*Area:* ${formState.area}
*Budget Range:* ${budgetLabel}
*Message:* ${formState.message || 'No additional note'}`;

    const encoded = encodeURIComponent(messageText);
    const waUrl = `https://wa.me/${contact.whatsappNumber}?text=${encoded}`;

    setTimeout(() => {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      setSubmitting(false);
      setSubmitted(true);
    }, 450);
  };

  return (
    <section id="contact" className="contact section theme-ivory" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact__layout">
          {/* Left Column: Details & Map */}
          <div className="contact__left">
            <SectionHeading index="10" label="Contact" titleId="contact-title" className="contact__heading">
              Visit, call, or <em>write</em>.
            </SectionHeading>

            <p className="contact__intro t-lead">
              Our partners are based at our DHA Karachi headquarters. Consultations welcome in person or remotely.
            </p>

            <div className="contact__details">
              <div className="contact__item">
                <Icon name="pin" size={20} strokeWidth={1.25} className="contact__icon" />
                <div>
                  <span className="contact__item-label t-label">Head Office</span>
                  <p className="contact__item-text t-body">{contact.address}</p>
                </div>
              </div>

              <div className="contact__item">
                <Icon name="phone" size={20} strokeWidth={1.25} className="contact__icon" />
                <div>
                  <span className="contact__item-label t-label">Telephone</span>
                  <p className="contact__item-text t-body">
                    <a href={contact.phoneHref} className="contact__link">
                      {contact.phoneDisplay}
                    </a>
                  </p>
                </div>
              </div>

              <div className="contact__item">
                <Icon name="whatsapp" size={20} strokeWidth={1.25} className="contact__icon" />
                <div>
                  <span className="contact__item-label t-label">Direct WhatsApp</span>
                  <p className="contact__item-text t-body">
                    <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="contact__link">
                      {contact.phoneDisplay}
                    </a>
                  </p>
                </div>
              </div>

              <div className="contact__item">
                <Icon name="mail" size={20} strokeWidth={1.25} className="contact__icon" />
                <div>
                  <span className="contact__item-label t-label">Email</span>
                  <p className="contact__item-text t-body">
                    <a href={`mailto:${contact.email}`} className="contact__link">
                      {contact.email}
                    </a>
                  </p>
                </div>
              </div>

              <div className="contact__item">
                <Icon name="clock" size={20} strokeWidth={1.25} className="contact__icon" />
                <div>
                  <span className="contact__item-label t-label">Hours</span>
                  <p className="contact__item-text t-body">{contact.hours}</p>
                </div>
              </div>
            </div>

            <div className="contact__map-frame editorial-card">
              <iframe
                title="Taqwa Enterprises Location Map"
                src={contact.mapEmbedUrl}
                width="100%"
                height="240"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="contact__iframe"
              />
            </div>
          </div>

          {/* Right Column: Sand Card Form */}
          <div className="contact__right">
            <div className="contact__form-panel editorial-card theme-sand">
              {submitted ? (
                <div className="contact__success" role="status">
                  <div className="contact__success-check">
                    <Icon name="check" size={32} strokeWidth={1.5} />
                  </div>
                  <h3 className="t-h3 contact__success-title">Consultation Request Sent</h3>
                  <p className="t-body contact__success-desc">
                    Thank you, <strong>{formState.name}</strong>. Your dossier has been prepared for our senior partners
                    on WhatsApp. We look forward to advising you.
                  </p>
                  <Button variant="outline" onClick={() => setSubmitted(false)}>
                    Send Another Request
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact__form" noValidate>
                  <h3 className="contact__form-title t-h3">Consultation Brief</h3>
                  <p className="contact__form-sub t-body">
                    Share your objectives below and a senior advisor will prepare relevant options prior to speaking.
                  </p>

                  {submitError && (
                    <div className="contact__alert" role="alert">
                      {submitError}
                    </div>
                  )}

                  <FormField
                    id="contact-name"
                    name="name"
                    label="Full Name"
                    value={formState.name}
                    onChange={handleChange}
                    required
                    error={errors.name}
                  />

                  <div className="contact__form-row">
                    <FormField
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      label="Phone / Mobile"
                      value={formState.phone}
                      onChange={handleChange}
                      required
                      error={errors.phone}
                    />

                    <FormField
                      id="contact-email"
                      name="email"
                      type="email"
                      label="Email Address (Optional)"
                      value={formState.email}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="contact__form-row">
                    <FormField
                      id="contact-interest"
                      name="interest"
                      as="select"
                      label="I am interested in"
                      value={formState.interest}
                      onChange={handleChange}
                      options={INTEREST_OPTIONS}
                    />

                    <FormField
                      id="contact-area"
                      name="area"
                      as="select"
                      label="Preferred Location"
                      value={formState.area}
                      onChange={handleChange}
                      options={AREAS.map((a) => ({ value: a.name, label: a.name }))}
                    />
                  </div>

                  <FormField
                    id="contact-budget"
                    name="budget"
                    as="select"
                    label="Budget Range"
                    value={formState.budget}
                    onChange={handleChange}
                    options={BUDGET_OPTIONS}
                  />

                  <FormField
                    id="contact-message"
                    name="message"
                    as="textarea"
                    label="Requirements or Notes"
                    value={formState.message}
                    onChange={handleChange}
                    rows={3}
                  />

                  <Button
                    type="submit"
                    variant="primary"
                    arrow={!submitting}
                    disabled={submitting}
                    className="contact__submit-btn"
                  >
                    {submitting ? (
                      <span className="contact__spinner-wrap">
                        <Icon name="loader" size={16} strokeWidth={1.75} className="contact__spinner" />
                        <span>Preparing Brief...</span>
                      </span>
                    ) : (
                      'Request Consultation'
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
