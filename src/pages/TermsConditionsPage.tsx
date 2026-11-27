import { motion } from 'framer-motion';
import {
  AlertTriangle,
  Bus,
  FileCheck2,
  FileText,
  MapPin,
  MessageCircle,
  Phone,
  RefreshCw,
  Scale,
} from 'lucide-react';
import { contactInfo, images, whatsappUrl } from '../data/siteData';
import { NavigateFunction } from '../types';
import { SEO } from '../components/SEO';
import { PageHero } from '../components/PageHero';

interface TermsConditionsPageProps {
  onNavigate?: NavigateFunction;
}

export function TermsConditionsPage({ onNavigate }: TermsConditionsPageProps) {
  const termsSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Terms and Conditions | Pandari Holidays Bengaluru',
    description:
      'Official Terms and Conditions for tour bookings, pilgrimage yatras, and luxury tourist bus rentals with Pandari Holidays Bangalore.',
    url: 'https://pandariholidays.in/terms-conditions',
    publisher: {
      '@type': 'TravelAgency',
      name: 'Pandari Holidays',
      telephone: contactInfo.phone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '288B, 9th Main, Manjunatha Nagar, Basaveshwaranagar',
        addressLocality: 'Bangalore',
        addressRegion: 'Karnataka',
        postalCode: '560010',
        addressCountry: 'IN',
      },
    },
  };

  const keyTerms = [
    {
      icon: <FileCheck2 className="policy-guarantee-icon" size={24} />,
      title: 'Transparent Quotations',
      description:
        'All bus hire and yatra quotes clearly itemize GST, toll fees, driver bata, interstate taxes, and parking charges.',
    },
    {
      icon: <RefreshCw className="policy-guarantee-icon" size={24} />,
      title: 'Defined Refund Slabs',
      description:
        'Structured cancellation guidelines provide fair and predictable refund timelines based on advance notification.',
    },
    {
      icon: <Bus className="policy-guarantee-icon" size={24} />,
      title: 'Certified Commercial Fleet',
      description:
        'Every bus, coach, and tempo traveller carries active All-India Tourist Permits, commercial fitness, and insurance.',
    },
    {
      icon: <Scale className="policy-guarantee-icon" size={24} />,
      title: 'Karnataka Jurisdiction',
      description:
        'All agreements and services are governed by Indian commercial law under the exclusive jurisdiction of Bengaluru courts.',
    },
  ];

  const cancellationSlabs = [
    {
      timing: '15 or more days prior to departure',
      deduction: '10% administrative processing fee',
      refund: '90% refund of total booking value',
    },
    {
      timing: '7 to 14 days prior to departure',
      deduction: '25% cancellation charge',
      refund: '75% refund of total booking value',
    },
    {
      timing: '3 to 6 days prior to departure',
      deduction: '50% cancellation charge',
      refund: '50% refund of total booking value',
    },
    {
      timing: 'Less than 72 hours or No-Show',
      deduction: '100% of booking amount',
      refund: 'Non-refundable (coach & hotels pre-committed)',
    },
  ];

  return (
    <>
      <SEO
        title="Terms & Conditions | Pandari Holidays Bengaluru - Booking & Cancellation Rules"
        description="Official Terms and Conditions of Pandari Holidays Bangalore. Review our booking policy, cancellation refund slabs, bus charter terms, and passenger guidelines."
        keywords="Pandari Holidays terms and conditions, Bangalore bus rental agreement, tour booking policy Karnataka, pilgrimage cancellation refund Bangalore"
        canonicalPath="/terms-conditions"
        schema={termsSchema}
      />

      <PageHero
        eyebrow="Service Agreement"
        title={
          <>
            Terms &amp;
            <br />
            <em>Conditions</em>
          </>
        }
        image={images.bus}
        breadcrumbs={[{ label: 'Terms & Conditions' }]}
        onNavigate={onNavigate}
      />

      <section className="section policy-page">
        <div className="container">
          {/* Key Terms */}
          <div className="policy-guarantees-grid">
            {keyTerms.map((item, idx) => (
              <motion.div
                key={item.title}
                className="policy-guarantee-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
              >
                <div className="policy-icon-box">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Main Legal Content */}
          <div className="policy-content-card">
            <div className="policy-header-meta">
              <span className="badge-legal">Service Agreement &amp; Passenger Contract</span>
              <p className="policy-last-updated">
                <strong>Effective Date:</strong> November 2026 |{' '}
                <strong>Company:</strong> Pandari Holidays (GST: {contactInfo.gst})
              </p>
            </div>

            <div className="policy-body">
              {/* Section 1 */}
              <div className="policy-section">
                <h2>1. Acceptance of Terms &amp; Scope of Service</h2>
                <p>
                  These Terms and Conditions constitute a legally binding agreement between you (&ldquo;Customer&rdquo;, &ldquo;Guest&rdquo;,
                  or &ldquo;Passenger&rdquo;) and <strong>Pandari Holidays</strong> (&ldquo;Company&rdquo;, &ldquo;we&rdquo;, or &ldquo;us&rdquo;),
                  headquartered at Basaveshwaranagar, Bengaluru, Karnataka.
                </p>
                <p>
                  By accessing our website (<strong>pandariholidays.in</strong>), paying an advance booking deposit, receiving an official travel voucher,
                  or boarding any vehicle operated by Pandari Holidays, you explicitly agree to comply with and be bound by these Terms and Conditions.
                </p>
              </div>

              {/* Section 2 */}
              <div className="policy-section">
                <h2>2. Booking Confirmation, Pricing &amp; GST</h2>
                <ul>
                  <li>
                    <strong>Advance Deposit:</strong> A reservation is considered confirmed only upon receipt of the stipulated advance deposit (typically 30% to 50% depending on the tour package or vehicle charter) and issuance of our written confirmation voucher.
                  </li>
                  <li>
                    <strong>Balance Settlement:</strong> The remaining balance must be cleared prior to boarding or at the commencement of travel, unless an approved written corporate credit arrangement is in place.
                  </li>
                  <li>
                    <strong>Currency &amp; Taxes:</strong> All rates are quoted in Indian National Rupees (INR). Invoices include applicable Goods and Services Tax (GST: <strong>{contactInfo.gst}</strong>) in accordance with government regulations.
                  </li>
                  <li>
                    <strong>Rate Inclusions:</strong> Unless otherwise specified in the written voucher, package rates cover transport as per the agreed itinerary. Personal expenses, laundry, entry tickets not mentioned, room service, and tipping are strictly excluded.
                  </li>
                </ul>
              </div>

              {/* Section 3 */}
              <div className="policy-section">
                <h2>3. Cancellation, Rescheduling &amp; Refund Policy</h2>
                <p>
                  We understand that circumstances can change unexpectedly. Because coaches, drivers, and hotels are pre-allocated and legally committed weeks in advance, the following standardized cancellation charges apply:
                </p>

                <div className="table-responsive">
                  <table className="policy-table">
                    <thead>
                      <tr>
                        <th>Cancellation Notice Period</th>
                        <th>Applicable Deduction</th>
                        <th>Refund Entitlement</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cancellationSlabs.map((slab, index) => (
                        <tr key={index}>
                          <td><strong>{slab.timing}</strong></td>
                          <td className="deduction-cell">{slab.deduction}</td>
                          <td className="refund-cell">{slab.refund}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="policy-notice-box alert-notice">
                  <AlertTriangle size={18} className="notice-icon" />
                  <span>
                    <strong>Non-Refundable Components:</strong> Special Entry Temple Darshan tickets (e.g. Tirupati TTD passes), non-refundable train/air connections, or government monument permits procured on your behalf are completely non-refundable once issued by the governing trust or authority.
                  </span>
                </div>
              </div>

              {/* Section 4 */}
              <div className="policy-section">
                <h2>4. Luxury Bus Rental &amp; Commercial Coach Hire Terms</h2>
                <p>
                  For private rentals of our luxury coaches (21-seater, 33-seater, 45-seater, 50-seater, and Tempo Travellers), the following commercial norms apply:
                </p>
                <ul>
                  <li>
                    <strong>Garage-to-Garage Calculation:</strong> Kilometers and operating hours are calculated starting from our vehicle garage (or designated dispatch depot) and terminating upon return to the garage, as per standard Karnataka tourist transport regulations.
                  </li>
                  <li>
                    <strong>Permits, Tolls &amp; Parking:</strong> Unless an all-inclusive rate package is explicitly agreed upon in writing, state border permits, NHAI toll fees, interstate entry taxes, and parking tickets are payable by the hiring party.
                  </li>
                  <li>
                    <strong>Driver Safety &amp; Night Allowance:</strong> For overnight trips or late-night operations past 10:00 PM, a standard Driver Bata (night allowance) applies. To ensure highway passenger safety, drivers must be provided adequate rest intervals and may not drive continuously beyond statutory limits.
                  </li>
                  <li>
                    <strong>Vehicle Route Accessibility:</strong> Coaches will travel only on motorable roads. If roads are inaccessible due to narrow lanes, low overhead wires, tree branches, or bridge weight limits, the driver reserves the right to stop at the nearest safe disembarkation point.
                  </li>
                </ul>
              </div>

              {/* Section 5 */}
              <div className="policy-section">
                <h2>5. Pilgrimage Tours &amp; Temple Darshan Guidelines</h2>
                <ul>
                  <li>
                    <strong>Temple Dress Codes:</strong> Pilgrims visiting temples (such as Tirupati Balaji, Rameswaram Ramanathaswamy, Madurai Meenakshi, or Padmanabhaswamy Temple) must strictly adhere to the traditional dress codes mandated by the respective temple trusts (e.g., Dhoti/Kurta for men, Sarees/Salwar with Dupatta for women).
                  </li>
                  <li>
                    <strong>Darshan Queue Times:</strong> Temple darshan timings are controlled entirely by temple trusts and administrative authorities. Pandari Holidays facilitates seamless logistics but cannot control darshan queues, special festival closures, VIP movements, or sudden temple protocol changes.
                  </li>
                  <li>
                    <strong>Punctuality:</strong> Group yatra passengers must adhere strictly to reporting schedules at bus boarding points, meals, and hotel check-outs to prevent inconvenience to co-passengers.
                  </li>
                </ul>
              </div>

              {/* Section 6 */}
              <div className="policy-section">
                <h2>6. Passenger Conduct &amp; Prohibited Items</h2>
                <p>
                  To maintain the sanctity of pilgrimage yatras and passenger security inside our commercial fleet:
                </p>
                <ul>
                  <li>
                    <strong>Strictly Prohibited:</strong> Consumption of alcohol, smoking, chewing tobacco/pan masala, carriage of firearms, explosives, hazardous chemicals, or contraband inside any Pandari Holidays vehicle is strictly prohibited.
                  </li>
                  <li>
                    <strong>Luggage &amp; Valuables:</strong> Passengers are responsible for safeguarding their cash, jewelry, electronic devices, and personal belongings. Pandari Holidays will not be held liable for loss, theft, or damage to unaccompanied luggage.
                  </li>
                  <li>
                    <strong>Right of Refusal:</strong> The Company reserves the right to disembark any passenger who engages in unruly, threatening, abusive, or dangerous behavior toward fellow passengers, drivers, or staff, with no entitlement to a refund.
                  </li>
                </ul>
              </div>

              {/* Section 7 */}
              <div className="policy-section">
                <h2>7. Force Majeure &amp; Limitation of Liability</h2>
                <p>
                  Pandari Holidays shall not be deemed in breach of contract or liable for any delay, itinerary change, or failure to perform services resulting from circumstances beyond our reasonable control (&ldquo;Force Majeure&rdquo;).
                </p>
                <p>
                  Such events include, but are not limited to: natural calamities (heavy monsoons, landslides, floods), state road blockades, regional strikes/bandhs, civil commotion, pandemic-related government lockdowns, border closures, or emergency vehicle mechanical breakdowns. In such events, our team will make all reasonable efforts to arrange alternative travel, but any additional boarding or hotel costs incurred shall be borne by the passengers.
                </p>
              </div>

              {/* Section 8 */}
              <div className="policy-section">
                <h2>8. Governing Law &amp; Dispute Resolution</h2>
                <p>
                  These Terms and Conditions and any disputes arising out of or related to tour bookings, bus charters, or payments shall be governed by, construed, and enforced in accordance with the substantive laws of the <strong>State of Karnataka and the Republic of India</strong>.
                </p>
                <p>
                  In the event of any legal dispute or claim, the courts situated exclusively in <strong>Bengaluru, Karnataka, India</strong> shall possess sole territorial and subject matter jurisdiction.
                </p>
              </div>

              {/* Section 9 */}
              <div className="policy-section policy-contact-section">
                <h2>9. Customer Care &amp; Operational Office</h2>
                <p>
                  For clarifications, booking modifications, or corporate charter agreements, please connect with our team:
                </p>
                <div className="policy-contact-details">
                  <div className="contact-detail-row">
                    <MapPin size={18} className="detail-icon" />
                    <span><strong>Operating Address:</strong> {contactInfo.address}</span>
                  </div>
                  <div className="contact-detail-row">
                    <Phone size={18} className="detail-icon" />
                    <span>
                      <strong>Telephone Booking Desk:</strong>{' '}
                      <a href={`tel:${contactInfo.phoneRaw}`}>{contactInfo.phone}</a> (7:00 AM &ndash; 10:00 PM)
                    </span>
                  </div>
                  <div className="contact-detail-row">
                    <MessageCircle size={18} className="detail-icon" />
                    <span>
                      <strong>Instant WhatsApp Support:</strong>{' '}
                      <a href={whatsappUrl('Hello Pandari Holidays, I have a question regarding terms & conditions.')} target="_blank" rel="noreferrer">
                        Chat with our travel coordinator
                      </a>
                    </span>
                  </div>
                  <div className="contact-detail-row">
                    <FileText size={18} className="detail-icon" />
                    <span><strong>GST Registration:</strong> {contactInfo.gst}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Actions Banner */}
            <div className="policy-footer-cta">
              <div>
                <h3>Need a Custom Tour or Bus Hire Estimate?</h3>
                <p>Contact our 20-year veteran travel team for transparent pricing and immediate availability.</p>
              </div>
              <div className="cta-actions">
                <a href={`tel:${contactInfo.phoneRaw}`} className="button button-navy">
                  <Phone size={16} /> Call +91 98444 88843
                </a>
                <a
                  href={whatsappUrl('Hello Pandari Holidays, I would like to book a bus or tour package.')}
                  target="_blank"
                  rel="noreferrer"
                  className="button button-primary"
                >
                  <MessageCircle size={16} /> WhatsApp Booking
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default TermsConditionsPage;
