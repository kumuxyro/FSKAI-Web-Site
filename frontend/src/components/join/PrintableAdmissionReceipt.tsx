import React from 'react';
import { createPortal } from 'react-dom';
import { ACADEMY_INFO } from '../../constants/academy';
import { useAdminCMS } from '../../contexts/AdminCMSContext';
import { useSiteMedia } from '../../contexts/SiteMediaContext';

export interface PrintableAdmissionReceiptData {
  referenceId: string;
  applicationDate?: string | Date;
  fullName: string;
  dateOfBirth?: string;
  gender?: string;
  parentGuardianName?: string;
  contactNumber?: string;
  whatsappNumber?: string;
  email?: string;
  fullAddress?: string;
  selectedProgram?: string;
  karateExperience?: string;
  preferredLocation?: string;
  preferredSlot?: string;
  status?: string;
  additionalInfo?: string;
}

interface PrintableAdmissionReceiptProps {
  data: PrintableAdmissionReceiptData;
  source: 'page' | 'modal';
}

function formatReadableDate(value?: string | Date): string {
  if (!value) return '';
  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) return '';
    return value.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  }

  const trimmed = value.trim();
  if (!trimmed) return '';

  // Handle YYYY-MM-DD cleanly without timezone shift
  const dateOnlyMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  const parsed = dateOnlyMatch
    ? new Date(Number(dateOnlyMatch[1]), Number(dateOnlyMatch[2]) - 1, Number(dateOnlyMatch[3]))
    : new Date(trimmed);

  if (Number.isNaN(parsed.getTime())) {
    return trimmed;
  }

  return parsed.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function cleanValue(value?: string): string {
  return typeof value === 'string' ? value.trim() : '';
}

export const PrintableAdmissionReceipt: React.FC<PrintableAdmissionReceiptProps> = ({
  data,
  source,
}) => {
  const { siteSettings } = useAdminCMS();
  const { getSlotImage } = useSiteMedia();

  if (typeof document === 'undefined') return null;

  const logoMedia = getSlotImage(
    'site_logo',
    '/fskai-logo.svg',
    'FSKAI Official Shotokan Tiger Emblem'
  );

  const formattedApplicationDate = formatReadableDate(data.applicationDate || new Date());
  const formattedDob = formatReadableDate(data.dateOfBirth);

  const applicantFields = [
    { label: 'Applicant Full Name', value: cleanValue(data.fullName) },
    { label: 'Date of Birth', value: formattedDob },
    { label: 'Gender', value: cleanValue(data.gender) },
    { label: 'Parent / Guardian Name', value: cleanValue(data.parentGuardianName) },
    { label: 'Contact Number', value: cleanValue(data.contactNumber) },
    { label: 'WhatsApp Number', value: cleanValue(data.whatsappNumber) },
    { label: 'Email Address', value: cleanValue(data.email) },
  ].filter((item) => item.value.length > 0);

  const fullAddress = cleanValue(data.fullAddress);

  const enrollmentFields = [
    { label: 'Selected Training Program', value: cleanValue(data.selectedProgram) },
    { label: 'Previous Karate Experience', value: cleanValue(data.karateExperience) },
    { label: 'Preferred Training Location', value: cleanValue(data.preferredLocation) },
    { label: 'Preferred Training Slot', value: cleanValue(data.preferredSlot) },
  ].filter((item) => item.value.length > 0);

  const additionalInfo = cleanValue(data.additionalInfo);
  const statusText = cleanValue(data.status);

  const officialAddress =
    cleanValue(siteSettings.mainAddress) || `${ACADEMY_INFO.address}, ${ACADEMY_INFO.cityState}`;
  const officialPhone = cleanValue(siteSettings.contactPhone) || ACADEMY_INFO.contactPhone;
  const officialEmail = cleanValue(siteSettings.contactEmail) || ACADEMY_INFO.contactEmail;
  const chiefInstructor = cleanValue(siteSettings.chiefInstructor) || ACADEMY_INFO.masterName;

  const receiptContent = (
    <div
      className="fskai-print-receipt-root"
      data-receipt-source={source}
      aria-hidden="true"
    >
      <article className="fskai-receipt-sheet">
        <div className="fskai-receipt-top-bar" />

        <div className="fskai-receipt-inner">
          {/* TOP + BODY GROUP */}
          <div className="fskai-receipt-main">
            {/* Official Header */}
            <header className="fskai-receipt-header">
              <div className="fskai-receipt-logo-wrap">
                <img
                  src={logoMedia.url}
                  alt="FSKAI Official Logo"
                  className="fskai-receipt-logo"
                  loading="eager"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="fskai-receipt-brand">
                <h1 className="fskai-receipt-org-name">
                  FUNAKOSHI SHOTOKAN KARATE ASSOCIATION INTERNATIONAL
                </h1>
                <p className="fskai-receipt-doc-title">
                  OFFICIAL MEMBERSHIP &amp; ADMISSION RECEIPT
                </p>
                <p className="fskai-receipt-lineage">
                  {ACADEMY_INFO.lineage} &bull; Est. {ACADEMY_INFO.establishedYear}
                </p>
              </div>
            </header>

            {/* Thin Red Divider */}
            <div className="fskai-receipt-red-divider" />

            {/* Reference Metadata Strip */}
            <section className="fskai-receipt-meta-strip">
              <div className="fskai-receipt-meta-item">
                <span className="fskai-receipt-meta-label">Application Reference ID</span>
                <span className="fskai-receipt-ref-value">{cleanValue(data.referenceId)}</span>
              </div>
              {formattedApplicationDate && (
                <div className="fskai-receipt-meta-item">
                  <span className="fskai-receipt-meta-label">Date of Application</span>
                  <span className="fskai-receipt-meta-value">{formattedApplicationDate}</span>
                </div>
              )}
              {statusText && (
                <div className="fskai-receipt-meta-item fskai-receipt-meta-status">
                  <span className="fskai-receipt-meta-label">Application Status</span>
                  <span className="fskai-receipt-status-badge">{statusText}</span>
                </div>
              )}
            </section>

            {/* Section 1: Applicant & Contact Details */}
            {(applicantFields.length > 0 || fullAddress) && (
              <section className="fskai-receipt-section">
                <h2 className="fskai-receipt-section-heading">
                  1. Applicant &amp; Contact Information
                </h2>
                <div className="fskai-receipt-grid">
                  {applicantFields.map((field) => (
                    <div key={field.label} className="fskai-receipt-field">
                      <span className="fskai-receipt-field-label">{field.label}</span>
                      <span className="fskai-receipt-field-value">{field.value}</span>
                    </div>
                  ))}
                  {fullAddress && (
                    <div className="fskai-receipt-field fskai-receipt-field-full">
                      <span className="fskai-receipt-field-label">Full Address</span>
                      <span className="fskai-receipt-field-value">{fullAddress}</span>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* Section 2: Training & Program Selection */}
            {(enrollmentFields.length > 0 || additionalInfo) && (
              <section className="fskai-receipt-section">
                <h2 className="fskai-receipt-section-heading">
                  2. Training Program &amp; Enrollment Details
                </h2>
                <div className="fskai-receipt-grid">
                  {enrollmentFields.map((field) => (
                    <div key={field.label} className="fskai-receipt-field">
                      <span className="fskai-receipt-field-label">{field.label}</span>
                      <span className="fskai-receipt-field-value">{field.value}</span>
                    </div>
                  ))}
                  {additionalInfo && (
                    <div className="fskai-receipt-field fskai-receipt-field-full">
                      <span className="fskai-receipt-field-label">
                        Additional Remarks / Notes
                      </span>
                      <span className="fskai-receipt-field-value fskai-receipt-notes">
                        {additionalInfo}
                      </span>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* Official Receipt Acknowledgement */}
            <section className="fskai-receipt-ack-box">
              <p className="fskai-receipt-ack-title">OFFICIAL ACKNOWLEDGEMENT</p>
              <p className="fskai-receipt-ack-text">
                This receipt confirms that the above membership and admission application has been
                received by Funakoshi Shotokan Karate Association International (FSKAI). Our
                admissions office will review the submitted details and contact the applicant to
                confirm orientation and dojo enrollment. Please present or quote your Application
                Reference ID during all future correspondence.
              </p>
            </section>
          </div>

          {/* Official Footer */}
          <footer className="fskai-receipt-footer">
            <div className="fskai-receipt-footer-divider" />
            <div className="fskai-receipt-footer-grid">
              <div className="fskai-receipt-footer-brand">
                <p className="fskai-receipt-footer-org">
                  FUNAKOSHI SHOTOKAN KARATE ASSOCIATION INTERNATIONAL (FSKAI)
                </p>
                <p className="fskai-receipt-footer-sub">
                  {chiefInstructor} &bull; {ACADEMY_INFO.title}
                </p>
              </div>
              <div className="fskai-receipt-footer-contact">
                <p>{officialAddress}</p>
                <p>
                  Phone: {officialPhone} &nbsp;|&nbsp; Email: {officialEmail}
                </p>
              </div>
            </div>
          </footer>
        </div>
      </article>
    </div>
  );

  return createPortal(receiptContent, document.body);
};
